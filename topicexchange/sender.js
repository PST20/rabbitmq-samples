// Import the RabbitMQ client library for Node.js
const amqp = require('amqplib');

async function publishMessage() {
  // 1️⃣ Connect to RabbitMQ server
  // This creates a TCP connection to the broker
  const connection = await amqp.connect('amqp://localhost');

  // 2️⃣ Create a channel
  // A channel is a lightweight virtual connection inside a TCP connection
  // All RabbitMQ operations (publish, consume, ack) happen on channels
  const channel = await connection.createChannel();

  // 3️⃣ Define the exchange name and routing key
  const exchange = 'orders_exchange';
  const routingKey = 'order.created';

  // 4️⃣ Declare the exchange
  // - 'topic' means routing is done using patterns (wildcards)
  // - durable: true means the exchange survives broker restarts
  await channel.assertExchange(exchange, 'topic', {
    durable: true
  });

  // 5️⃣ Create the actual message payload
  // This is the business data that the consumer will process
  const message = {
    senderUserId: 'user_123',       // Who sent the message
    action: 'order_created',        // What happened
    payload: {
      orderId: 987,
      amount: 49.99
    }
  };

  // 6️⃣ Publish the message to the exchange
  channel.publish(
    exchange,                       // Where to send the message
    routingKey,                     // Label used for routing
    Buffer.from(JSON.stringify(message)), // Message body must be a Buffer
    {
      // Message properties (metadata)
      headers: {
        sender: 'user_123'           // Optional: sender info in headers
      },
      contentType: 'application/json', // Helps consumers parse the message
      persistent: true               // Message is saved to disk (if queue is durable)
    }
  );

  console.log('Message sent:', message);

  // 7️⃣ Gracefully close channel and connection
  // Small delay ensures the message is actually sent
  setTimeout(() => {
    channel.close();
    connection.close();
  }, 500);
}

// 8️⃣ Run the producer
publishMessage().catch(err => {
  console.error('Error publishing message:', err);
});

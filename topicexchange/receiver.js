// Import the RabbitMQ client library
const amqp = require('amqplib');

async function consumeMessages() {
  // 1️⃣ Connect to RabbitMQ server
  // This opens a TCP connection to the broker
  const connection = await amqp.connect('amqp://localhost');

  // 2️⃣ Create a channel
  // Channels are lightweight and used for all AMQP operations
  const channel = await connection.createChannel();

  // 3️⃣ Define exchange, queue, and routing key pattern
  const exchange = 'orders_exchange';
  const queue = 'orders_queue';
  const routingKey = 'order.*';

  // 4️⃣ Declare the exchange
  // - type: 'topic' → supports wildcard routing
  // - durable: true → survives broker restarts
  await channel.assertExchange(exchange, 'topic', {
    durable: true
  });

  // 5️⃣ Declare the queue
  // - durable: true → messages survive broker restart
  // The queue will store messages until a consumer processes them
  await channel.assertQueue(queue, {
    durable: true
  });

  // 6️⃣ Bind the queue to the exchange
  // This tells RabbitMQ:
  // "Send me all messages whose routing key matches 'order.*'"
  await channel.bindQueue(queue, exchange, routingKey);

  console.log('Waiting for messages...');

  // 7️⃣ Start consuming messages from the queue
  channel.consume(queue, (msg) => {
    // msg will be null if the consumer is canceled
    if (!msg) return;

    // 8️⃣ Read and parse the message body
    // Message content is a Buffer → convert to string → parse JSON
    const content = JSON.parse(msg.content.toString());

    // 9️⃣ Read sender information
    // From message body (business-level information)
    const senderFromBody = content.senderUserId;

    // From message headers (technical metadata)
    const senderFromHeader = msg.properties.headers?.sender;

    console.log('Received message');
    console.log('Sender (body):', senderFromBody);
    console.log('Sender (header):', senderFromHeader);
    console.log('Action:', content.action);
    console.log('Payload:', content.payload);

    // 🔟 Acknowledge the message
    // This tells RabbitMQ:
    // "I have successfully processed this message"
    // Once ACKed, the message is removed from the queue
    channel.ack(msg);
  });
}

// 1️⃣1️⃣ Run the consumer
consumeMessages().catch(err => {
  console.error('Error consuming message:', err);
});

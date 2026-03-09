/**
 * sender.js
 *
 * Sends messages with different priorities to RabbitMQ.
 * Higher priority messages are delivered first.
 */

const amqp = require("amqplib");

async function sendMessages() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "priority_queue";

  // Declare a priority queue
  await channel.assertQueue(queue, {
    durable: true,
    arguments: {
      "x-max-priority": 10 // Priority range: 0 (low) → 10 (high)
    }
  });

  // Messages with different priorities
  const messages = [
    { text: "Low priority message", priority: 1 },
    { text: "Medium priority message", priority: 5 },
    { text: "HIGH priority message", priority: 9 }
  ];

  messages.forEach(msg => {
    channel.sendToQueue(
      queue,
      Buffer.from(msg.text),
      {
        priority: msg.priority,
        persistent: true // survives broker restart
      }
    );

    console.log(`📤 Sent: "${msg.text}" (priority=${msg.priority})`);
  });

  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

sendMessages().catch(console.error);

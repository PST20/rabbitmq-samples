/**
 * receiver.js
 *
 * Receives messages from a priority queue.
 * RabbitMQ delivers higher-priority messages first.
 */

const amqp = require("amqplib");

async function receiveMessages() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "priority_queue";

  // Must match sender queue declaration
  await channel.assertQueue(queue, {
    durable: true,
    arguments: {
      "x-max-priority": 10
    }
  });

  console.log("👂 Waiting for messages...\n");

  channel.consume(queue, msg => {
    if (msg) {
      console.log(`📥 Received: "${msg.content.toString()}"`);
      channel.ack(msg);
    }
  });
}

receiveMessages().catch(console.error);

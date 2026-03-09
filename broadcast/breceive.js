/**
 * receiver.js
 * 
 * This script listens for broadcasts from the sender.
 * Each instance of this script will receive all messages.
 */

const amqp = require("amqplib");

async function startReceiver() {
  try {
    const connection = await amqp.connect("amqp://localhost"); // Connect to RabbitMQ
    const channel = await connection.createChannel();

    const exchange = "meeting.broadcast";

    // Ensure exchange exists
    await channel.assertExchange(exchange, "fanout", { durable: false });

    // Create a temporary, exclusive queue for this receiver
    const q = await channel.assertQueue("", { exclusive: true });

    // Bind the queue to the fanout exchange
    await channel.bindQueue(q.queue, exchange, "");

    console.log("👂 Listening for broadcasts...");

    // Consume messages
    channel.consume(q.queue, (msg) => {
      if (msg) {
        const data = JSON.parse(msg.content.toString());
        console.log("📥 Received broadcast:", data.text);
        channel.ack(msg);
      }
    });

  } catch (err) {
    console.error("❌ Failed to start receiver:", err);
  }
}

// Start the receiver
startReceiver();

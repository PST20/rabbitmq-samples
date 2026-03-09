/**
 * sender.js
 * 
 * This script broadcasts messages to all receivers using a fanout exchange.
 */

const amqp = require("amqplib");

async function sendBroadcast(messageText) {
  try {
    const connection = await amqp.connect("amqp://localhost"); // Connect to RabbitMQ
    const channel = await connection.createChannel();

    const exchange = "meeting.broadcast";

    // Fanout exchange = broadcast to all queues
    await channel.assertExchange(exchange, "fanout", { durable: false });

    const message = {
      type: "ADMIN",
      text: messageText,
      timestamp: Date.now()
    };

    // Publish message
    channel.publish(exchange, "", Buffer.from(JSON.stringify(message)));
    console.log("📢 Broadcast sent:", message);

    // Close connection shortly after
    setTimeout(() => {
      connection.close();
      process.exit(0);
    }, 500);

  } catch (err) {
    console.error("❌ Failed to send broadcast:", err);
  }
}

// Example: send a broadcast message
sendBroadcast("Hello participants! Meeting will end in 5 minutes.");

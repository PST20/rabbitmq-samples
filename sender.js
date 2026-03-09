/**
 * sender.js
 * ---------
 * This script CONNECTS to RabbitMQ and SENDS a message
 * to a queue called "hello_queue".
 */

const amqp = require("amqplib");

async function sendMessage() {
  let connection;

  try {
    // 1. Connect to RabbitMQ
    const connection = await amqp.connect("amqp://localhost");

    // 2. Create a channel
    const channel = await connection.createChannel();

    // 3. Declare the same queue as receiver
    const queueName = "hello_queue";
    await channel.assertQueue(queueName, {
      durable: false,
    });

    // 4. Message to send
    const message = "Hello RabbitMQ 🐰";

    // 5. Send message to queue
    channel.sendToQueue(queueName, Buffer.from(message));

    console.log("📤 Sent message:", message);

    // 6. Close connection after a short delay
    setTimeout(() => {
      connection.close();
      process.exit(0);
    }, 500);

  } catch (err) {
    console.error("❌ Failed to send message:", err.message);

    if (connection) {
      connection.close();
    }
  }
}

// Send the message
sendMessage();

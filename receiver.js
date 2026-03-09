/**
 * receiver.js
 * -----------
 * This script CONNECTS to RabbitMQ and LISTENS for messages
 * from a queue called "hello_queue".
 */

const amqp = require("amqplib");

async function startReceiver() {
  try {
    // 1. Connect to RabbitMQ
    // Uses default credentials: guest / guest
    const connection = await amqp.connect("amqp://localhost");

    // 2. Create a channel (logical connection)
    const channel = await connection.createChannel();

    // 3. Declare (create) a queue
    // If it already exists, RabbitMQ does nothing
    const queueName = "hello_queue";
    await channel.assertQueue(queueName, {
      durable: false, // messages are not persisted on disk
    });

    console.log("📥 Receiver is waiting for messages...");

    // 4. Consume messages from the queue
    channel.consume(queueName, (msg) => {
      if (msg !== null) {
        const message = msg.content.toString();
        console.log("✅ Received message:", message);

        // Tell RabbitMQ the message was processed
        channel.ack(msg);
      }
    });

    // 5. Handle connection errors
    connection.on("error", (err) => {
      console.error("❌ RabbitMQ connection error:", err.message);
    });

    connection.on("close", () => {
      console.error("⚠️ RabbitMQ connection closed");
    });

  } catch (err) {
    // This catches connection / channel / queue errors
    console.error("❌ Failed to start receiver:", err.message);
  }
}

// Start the receiver
startReceiver();

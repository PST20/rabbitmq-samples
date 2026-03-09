## STEPS
1. Download and Install erlang
2. Download and Install RabbitMQ for windows
3. Add path in system env variables
4. Start RabbitMQ service (rabbitmq terminal)
5. View connections Dashboard at http://localhost:15672/
6. Start coding in node.js using ```amqplib```.


## Concepts
### Channels [https://www.rabbitmq.com/docs/channels](https://www.rabbitmq.com/docs/channels)
AMQP 0-9-1 connections are multiplexed with channels that can be thought of as "lightweight connections that share a single TCP connection". Every protocol operation performed by a client happens on a channel. Communication on a particular channel is completely separate from communication on another channel, therefore every protocol method also carries a channel ID (a.k.a. channel number), an integer that both the broker and clients use to figure out which channel the method is for.


### Queue — “a mailbox”
📬 Queue = where messages wait
Messages sit here until a consumer reads them
Consumers read from queues
Messages are removed once acknowledged

### Exchange — “a traffic router”
The purpose of exchanges is to route all messages that flow through them to one or more queues, streams, or other exchanges.
🚦Exchange = decides where messages go
Producers publish messages to an exchange
Exchange looks at rules and routes messages to queues
Exchanges NEVER store messages

RabbitMQ ships with multiple exchange types:
- Fanout: Broadcast (send to all bound queues)
- Topic: Route messages using pattern matching on routing keys (wildcards like * and #)
- Direct: Route messages using an exact match between routing key and binding key
- Default direct exchange: a built-in direct exchange with special characteristics
- Local Random: Route to a random queue on the same node (used in clustered setups)
- JMS Topic: JMS-compatible topic exchange (for Java/JMS interoperability)
- Consistent Hashing exchange: Route messages based on a hash of the routing key, keeping related messages together
- Random exchange: Route messages to a random bound queue
- Recent history exchange: Route messages based on recent routing history (advanced / niche use)
- Headers: Route messages based on message headers instead of routing keys

### Binding — “a subscription rule”
🔗 Binding = rule that connects a queue to an exchange
Says which messages a queue is interested in
Uses a binding key

### Routing key — “the message label”
🏷️ Routing key = label attached to the message
Producer sets it
Exchange uses it to decide routing

### Topic exchange — “smart filtering”
🧠 Topic exchange = routes messages by patterns
Uses words separated by dots
Supports wildcards:
```
    * = one word
    # = zero or more words
```





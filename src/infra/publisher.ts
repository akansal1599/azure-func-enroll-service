import { DefaultAzureCredential } from "@azure/identity";
import { ServiceBusClient } from "@azure/service-bus";

export interface Publisher {
  send: (message: unknown) => Promise<void>;
}

let injected: Publisher | null = null;
export function setPublisher(pub: Publisher) {
  injected = pub;
}

export function getPublisher(): Publisher {
  if (injected) return injected;

  const serviceBusHostName = process.env.SERVICEBUS_NAMESPACE_HOST_NAME!;
  const topic = process.env.SERVICEBUS_TOPIC_NAME!;

  const cred = new DefaultAzureCredential();
  const client = new ServiceBusClient(serviceBusHostName, cred);
  const sender = client.createSender(topic);

  return {
    send: async (message) => {
      await sender.sendMessages({
        body: message,
        contentType: "application/json",
      });
    },
  };
}

import "server-only";

import { MongoClient, ServerApiVersion } from "mongodb";

declare global {
  var jasperMongoClient: Promise<MongoClient> | undefined;
}

function clientPromise() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured.");
  if (!globalThis.jasperMongoClient) {
    const client = new MongoClient(uri, {
      // Vercel functions create short-lived connections. Keep the pool small
      // and make TLS/timeouts explicit for Atlas SRV connections.
      tls: true,
      maxPoolSize: 5,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 10_000,
      connectTimeoutMS: 10_000,
      socketTimeoutMS: 15_000,
      serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true },
    });
    globalThis.jasperMongoClient = client.connect();
  }
  return globalThis.jasperMongoClient;
}

export async function database() {
  const client = await clientPromise();
  return client.db(process.env.MONGODB_DB ?? "jaspercreativity");
}

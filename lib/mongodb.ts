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

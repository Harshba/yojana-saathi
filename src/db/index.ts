import { MongoClient, type Db } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  __yojanaSaathiMongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required. Add it to your environment before using the API.");
  }

  if (!globalForMongo.__yojanaSaathiMongoClientPromise) {
    const promise = new MongoClient(process.env.MONGODB_URI).connect();
    if (process.env.NODE_ENV !== "production") {
      globalForMongo.__yojanaSaathiMongoClientPromise = promise;
    }
    return promise;
  }

  return globalForMongo.__yojanaSaathiMongoClientPromise;
}

export async function getDatabase(): Promise<Db> {
  return (await getClientPromise()).db(process.env.MONGODB_DB ?? "yojana_saathi");
}

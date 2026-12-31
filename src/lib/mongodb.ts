import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as { mongo?: Promise<MongoClient> };

// MONGODB_URI 가 없으면 null 을 돌려줘 DB 없이도 페이지가 동작합니다.
export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo.mongo) {
    globalForMongo.mongo = new MongoClient(uri).connect().catch((error) => {
      globalForMongo.mongo = undefined; // 다음 요청에서 다시 연결
      throw error;
    });
  }
  return globalForMongo.mongo;
}

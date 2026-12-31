import { links } from "@/data/profile";
import { getMongoClient } from "@/lib/mongodb";

export async function POST(request: Request) {
  const id = await request.text();
  if (!links.some((link) => link.id === id)) {
    return new Response(null, { status: 400 });
  }

  const client = getMongoClient();
  if (client) {
    try {
      await (await client)
        .db("linknamu")
        .collection<{ _id: string; count: number }>("clicks")
        .updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    } catch (error) {
      console.error("클릭 수 저장 실패:", error);
      return new Response(null, { status: 500 });
    }
  }
  return new Response(null, { status: 204 });
}

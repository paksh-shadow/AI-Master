import { getPostSummaries } from "@/lib/posts";

export async function GET() {
  const posts = getPostSummaries();
  return Response.json(posts);
}

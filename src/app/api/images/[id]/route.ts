import { db } from "@/lib/db";

export async function GET(_request: Request, { params }: RouteContext<"/api/images/[id]">) {
  const { id } = await params;
  const image = await db().prepare("SELECT data FROM images WHERE id = ?").bind(id).first<{ data: string }>();
  if (!image) return new Response(null, { status: 404 });
  return new Response(Buffer.from(image.data, "base64"), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

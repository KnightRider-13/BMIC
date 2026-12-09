import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ClassPage } from "@/components/DetailPage";
import { loadContent } from "@/lib/db";
import { sharePicture, siteName } from "@/lib/share";

const find = cache(async (id: string) => (await loadContent()).classes.find((c) => String(c.id) === id));

export async function generateMetadata({ params }: PageProps<"/classes/[id]">): Promise<Metadata> {
  const item = await find((await params).id);
  if (!item) return {};
  const description = [item.audience, item.days, item.time].filter(Boolean).join(" · ");
  return {
    title: item.title,
    description,
    openGraph: { siteName, type: "website", title: item.title, description, images: [sharePicture(item.image)] },
  };
}

export default async function SharedClassPage({ params }: PageProps<"/classes/[id]">) {
  const item = await find((await params).id);
  if (!item) notFound();
  return (
    <main className="tw">
      <ClassPage item={item} />
    </main>
  );
}

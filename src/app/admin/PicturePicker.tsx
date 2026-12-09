"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { labelClass } from "@/components/Modal";
import { icons, isIcon, photos } from "@/lib/content";
import { ErrorText } from "./parts";

/** A picture as it is on the website: an icon whole, a photo filling its space. */
export function Picture({ src, className }: { src: string; className: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={160}
      height={100}
      unoptimized={!/^\/(images|icons)\//.test(src)}
      className={`${isIcon(src) ? "object-contain" : "object-cover"} ${className}`}
    />
  );
}

/** An event chooses one of our photos or uploads its own; a class chooses one of our icons. */
export function PicturePicker({ value, kind }: { value: string; kind: "photo" | "icon" }) {
  const [image, setImage] = useState(value);
  const [upload, setUpload] = useState("");
  const [error, setError] = useState("");
  const own = upload || (value.startsWith("/api/") ? value : "");

  useEffect(() => () => URL.revokeObjectURL(upload), [upload]);

  async function choose(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    input.value = "";
    try {
      const small = await shrink(file);
      // Put the small copy in the form, in place of the original.
      const files = new DataTransfer();
      files.items.add(new File([small], "photo.jpg", { type: "image/jpeg" }));
      input.files = files.files;
      const url = URL.createObjectURL(small);
      setUpload(url);
      setImage(url);
      setError("");
    } catch {
      setError("That photo couldn't be opened. Please try a JPG or PNG.");
    }
  }

  const tile = (src: string) => (
    <label
      key={src}
      className="relative block cursor-pointer overflow-hidden rounded-lg border-2 border-transparent transition hover:border-gold-300 has-checked:border-gold-500 has-checked:ring-2 has-checked:ring-gold-400/50 has-focus-visible:ring-2 has-focus-visible:ring-forest-800"
    >
      <input
        type="radio"
        name="image"
        value={src}
        checked={image === src}
        onChange={() => setImage(src)}
        aria-label={src === own ? "Your photo" : src.replace(/^.*\/|\.webp$/g, "").replace("-", " ")}
        className="sr-only"
      />
      <Picture src={src} className={isIcon(src) ? "aspect-square w-full p-0.5" : "aspect-[16/10] w-full"} />
    </label>
  );

  return (
    <fieldset>
      <legend className={labelClass}>Picture</legend>
      {kind === "icon" ? (
        <div className="mt-1.5 grid grid-cols-6 gap-1.5">{icons.map(tile)}</div>
      ) : (
        <div className="mt-1.5 grid grid-cols-4 gap-1.5">{photos.map(tile)}</div>
      )}
      {kind === "photo" && (
        <div className="mt-2.5 flex items-center gap-3">
          {own && <div className="w-20">{tile(own)}</div>}
          <label className="cursor-pointer rounded-md border border-forest-900/30 px-3 py-1.5 text-sm font-semibold text-forest-800 transition focus-within:ring-2 focus-within:ring-gold-400 hover:border-gold-500 hover:bg-white">
            {own ? "Change your photo" : "Upload your own photo"}
            <input type="file" name="photo" accept="image/*" onChange={choose} className="sr-only" />
          </label>
        </div>
      )}
      <ErrorText>{error}</ErrorText>
    </fieldset>
  );
}

/** Makes a phone photo small enough to load quickly. */
async function shrink(file: File): Promise<Blob> {
  const photo = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / Math.max(photo.width, photo.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(photo.width * scale);
  canvas.height = Math.round(photo.height * scale);
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(photo, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("No image"))), "image/jpeg", 0.8),
  );
}

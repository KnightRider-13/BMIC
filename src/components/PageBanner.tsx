import Image from "next/image";
import Link from "next/link";

export function PageBanner({
  title,
  image,
  imagePosition = "center",
  parent,
}: {
  title: string;
  image: string;
  imagePosition?: string;
  /** The page this one is under, for the breadcrumb. */
  parent?: { href: string; label: string };
}) {
  return (
    <div className="relative flex h-[24svh] min-h-36 items-center overflow-hidden bg-forest-950 text-white">
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/60 to-forest-950/10" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-gold-500 via-gold-300 to-transparent" />
      <div className="relative mx-auto w-full max-w-[90rem] px-gutter">
        <h1 className="animate-rise font-display text-[clamp(2.4rem,7svh,3.75rem)] font-extrabold leading-tight tracking-tight">
          {title}
        </h1>
        <nav aria-label="Breadcrumb" className="mt-[1svh] text-sm text-cream-100/80">
          <Link href="/" className="hover:text-gold-300">
            Home
          </Link>
          <span className="mx-2 text-gold-400">›</span>
          {parent && (
            <>
              <Link href={parent.href} className="hover:text-gold-300">
                {parent.label}
              </Link>
              <span className="mx-2 text-gold-400">›</span>
            </>
          )}
          <span aria-current="page">{title}</span>
        </nav>
      </div>
    </div>
  );
}

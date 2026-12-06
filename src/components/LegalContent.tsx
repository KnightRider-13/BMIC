import Link from "next/link";
import { Fragment } from "react";
import { legalDate, type LegalPage } from "@/lib/legal";
import { legalNav } from "@/lib/site";
import { LegalReader } from "./LegalReader";

/** A policy, with its sections listed beside it. The whole page fits one screen; the text scrolls inside it. */
export function LegalContent({ page, path }: { page: LegalPage; path: string }) {
  const sections = page.text
    .trim()
    .split(/\n*^# /m)
    .filter(Boolean)
    .map((section) => {
      const [title, ...lines] = section.split("\n");
      return { title, lines };
    });

  return (
    <section className="legal">
      <div className="legal-banner">
        <div className="legal-banner-in">
          <nav className="legal-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>›</span>
            <span aria-current="page">{page.title}</span>
          </nav>
          <h1>{page.title}</h1>
          <nav className="legal-tabs" aria-label="Legal documents">
            {legalNav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={item.href === path ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <LegalReader key={page.title} label={page.title} titles={sections.map((s) => s.title)}>
        {sections.map(({ title, lines }) => (
          <section key={title}>
            <h2>{title}</h2>
            {lines.map((line, i) => (
              <Line key={i} line={line} />
            ))}
          </section>
        ))}
        <p className="legal-date">{legalDate}</p>
      </LegalReader>
    </section>
  );
}

function Line({ line }: { line: string }) {
  if (!line.trim()) return null;
  if (line.startsWith("## ")) return <h3>{line.slice(3)}</h3>;
  const [, marker, text] = line.match(/^(-|\d+\.) (.*)/) ?? [];
  if (!marker) return <p>{withLinks(line)}</p>;
  return (
    <p className="legal-item">
      <span>{marker === "-" ? "•" : marker}</span>
      <span>{withLinks(text)}</span>
    </p>
  );
}

/** Makes web and email addresses clickable. */
function withLinks(text: string) {
  return text.split(/(https:\/\/[\w./-]*[\w/]|[\w.]+@[\w.]*\w)/).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const web = part.startsWith("https");
    return (
      <a
        key={i}
        href={web ? part : `mailto:${part}`}
        {...(web && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {part}
      </a>
    );
  });
}

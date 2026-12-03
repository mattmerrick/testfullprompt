import Link from "next/link";
import { getPillarGuides, getProgrammaticGuides } from "@/lib/catalog";

export const metadata = {
  title: "Board game gift guides",
  description: "Editorial and budget guides for family board games.",
};

export default function GuidesIndexPage() {
  const pillars = getPillarGuides();
  const programmatic = getProgrammaticGuides();

  return (
    <div>
      <h1 className="text-3xl font-bold text-stone-900">Guides</h1>
      <p className="mt-2 text-stone-600">Pillar picks plus budget × audience long-tail pages.</p>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">Pillar guides</h2>
        <ul className="space-y-3">
          {pillars.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="font-medium text-amber-900 hover:underline">
                {g.title}
              </Link>
              <p className="text-sm text-stone-600">{g.metaDescription}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">Budget & audience</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {programmatic.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="text-sm text-stone-700 hover:text-amber-800">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
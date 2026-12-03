import Link from "next/link";
import { siteConfig } from "@/lib/site";

const links = [
  { href: "/guides", label: "Guides" },
  { href: "/deals", label: "Deals" },
  { href: "/25", label: "Under $25" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-xl font-bold text-amber-900">
          {siteConfig.name}
        </Link>
        <nav className="flex flex-wrap gap-4 text-sm font-medium text-stone-700">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-amber-800">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
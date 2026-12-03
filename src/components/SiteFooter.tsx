import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-stone-600">
        <p className="font-semibold text-stone-900">{siteConfig.name}</p>
        <p className="mt-2 max-w-2xl">{siteConfig.affiliateDisclosure}</p>
        <p className="mt-2 text-xs text-stone-500">
          Prices change often on Amazon. We show budget tiers, not live scraped prices.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/disclosure" className="hover:text-amber-800">
            Disclosure
          </Link>
          <Link href="/privacy" className="hover:text-amber-800">
            Privacy
          </Link>
          <Link href="/contact" className="hover:text-amber-800">
            Contact
          </Link>
          <Link href="/feed.xml" className="hover:text-amber-800">
            RSS
          </Link>
        </div>
      </div>
    </footer>
  );
}
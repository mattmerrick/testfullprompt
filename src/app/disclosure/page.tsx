import { siteConfig } from "@/lib/site";

export const metadata = { title: "Affiliate disclosure" };

export default function DisclosurePage() {
  return (
    <div className="max-w-2xl space-y-4 text-stone-700">
      <h1>Affiliate disclosure</h1>
      <p>{siteConfig.affiliateDisclosure}</p>
      <p>
        Some links on this site are affiliate links to Amazon.com. If you click and buy, we may earn a commission at no
        extra cost to you.
      </p>
      <p>We are not owned by or affiliated with Amazon beyond the Associates Program.</p>
    </div>
  );
}
import { siteConfig } from "@/lib/site";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="max-w-2xl space-y-4 text-stone-700">
      <h1>About {siteConfig.name}</h1>
      <p>
        {siteConfig.name} is a hand-curated board game catalog sorted by budget — built with the{" "}
        <a href="https://mattmerrick.com/playbook/full-your-niche.md">Matthew Merrick affiliate playbook</a>{" "}
        (Toys Under style).
      </p>
      <p>
        We write our own blurbs, skip scraped Amazon reviews, and link out for live prices. Amazon Associates tag:{" "}
        <code>testsite0af-20</code> via environment variable in production.
      </p>
    </div>
  );
}
export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="max-w-2xl space-y-4 text-stone-700">
      <h1>Privacy</h1>
      <p>
        We use privacy-friendly analytics only when configured (Plausible via <code>NEXT_PUBLIC_PLAUSIBLE_DOMAIN</code>
        ). We do not sell personal data.
      </p>
      <p>Amazon handles checkout when you leave our site via affiliate links.</p>
    </div>
  );
}
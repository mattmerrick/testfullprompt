import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-stone-900">Page not found</h1>
      <p className="mt-2 text-stone-600">That aisle or guide does not exist yet.</p>
      <Link href="/" className="mt-6 inline-block text-amber-800 hover:underline">
        Back home
      </Link>
    </div>
  );
}
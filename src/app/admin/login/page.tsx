import { AdminLoginForm } from "./AdminLoginForm";

export const metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-bold text-stone-900">Catalog admin</h1>
      <p className="mt-2 text-sm text-stone-600">
        Vet ASINs, edit blurbs, toggle featured. On Vercel, export JSON and commit — or run locally to persist file writes.
      </p>
      <AdminLoginForm />
    </div>
  );
}
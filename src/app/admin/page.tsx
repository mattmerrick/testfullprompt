import { redirect } from "next/navigation";
import { isAdminSession } from "@/lib/admin-auth";
import { AdminPanel } from "./AdminPanel";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminSession();
  if (!authed) {
    redirect("/admin/login");
  }
  return <AdminPanel />;
}
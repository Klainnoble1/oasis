import { redirect } from "next/navigation";
import AdminLoginForm from "@/components/AdminLoginForm";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/admin");
  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <p className="section-kicker">Oasis books &amp; print</p>
        <h1>Admin sign in.</h1>
        <p>Manage catalog books, imports, and cover images.</p>
        <AdminLoginForm />
      </section>
    </main>
  );
}

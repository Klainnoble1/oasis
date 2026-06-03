import { redirect } from "next/navigation";
import AdminCatalog from "@/components/AdminCatalog";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  return <AdminCatalog />;
}

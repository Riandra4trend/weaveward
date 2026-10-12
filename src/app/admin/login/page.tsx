import AdminLogin from "../login-form";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { getAdminState } from "@/lib/cms-auth";

export default async function LoginPage() {
  await connection();
  if ((await getAdminState()).authenticated) redirect("/admin");
  return <AdminLogin />;
}

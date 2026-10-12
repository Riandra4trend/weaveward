import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminState } from "@/lib/cms-auth";
import AdminWorkspace from "./workspace";

export default async function AdminPage() {
  const state = await getAdminState();
  if (!state.authenticated) redirect("/admin/login");
  return <Suspense fallback={<p style={{ padding: 32 }}>Opening editorial workspace...</p>}><AdminWorkspace /></Suspense>;
}

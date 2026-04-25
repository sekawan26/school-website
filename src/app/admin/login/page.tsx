import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Admin Login" };

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");
  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-green-700 to-green-900 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-6">
          <div className="h-14 w-14 rounded-full bg-green-700 text-white grid place-items-center font-bold text-xl mx-auto">
            M
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mt-3">Admin Dashboard</h1>
          <p className="text-sm text-slate-500">MTsM 1 Banjaranyar</p>
        </div>
        <LoginForm />
        <div className="mt-6 text-xs text-center text-slate-500 border-t pt-4">
          Default: admin@mtsm1banjaranyar.sch.id / admin123
        </div>
      </div>
    </div>
  );
}

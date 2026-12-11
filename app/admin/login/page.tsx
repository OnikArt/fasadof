import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { BrandLogo } from "@/components/BrandLogo";
import { getManagerFromCookieHeader, isManagerSessionConfigured, readManagerAuthEnv } from "@/server/manager-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Вход в админ-панель",
  description: "Защищённый вход в админ-панель ФасадоФ.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLoginPage() {
  const requestHeaders = await headers();
  const env = readManagerAuthEnv();
  const manager = await getManagerFromCookieHeader(requestHeaders.get("cookie"), env);

  if (manager) redirect("/admin/support");

  return (
    <main id="main-content" tabIndex={-1} className="admin-login-page section">
      <div className="admin-login-copy">
        <a href="/" aria-label="ФасадоФ — на главную"><BrandLogo /></a>
        <p className="eyebrow">ФасадоФ</p>
        <h1>Вход в админ-панель</h1>
        <p>
          Войдите в рабочий кабинет, чтобы управлять каталогом, заявками и обращениями покупателей.
        </p>
        {!isManagerSessionConfigured(env) && (
          <div className="admin-warning" role="alert">
            Вход пока не настроен. Обратитесь к администратору сайта.
          </div>
        )}
      </div>
      <AdminLoginForm />
    </main>
  );
}

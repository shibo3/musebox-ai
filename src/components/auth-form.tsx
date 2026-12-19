"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const t = useTranslations("Pages");
  const isLogin = mode === "login";

  return (
    <section className="container-page flex justify-center py-16">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-7">
        <h1 className="text-2xl font-semibold tracking-tight">
          {isLogin ? t("loginTitle") : t("signupTitle")}
        </h1>
        <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
          <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
          {t("authNote")}
        </p>
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label htmlFor="auth-email" className="text-sm font-medium">
              {t("email")}
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              className="mt-1.5 h-10 w-full rounded-md border border-border bg-background px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="auth-password" className="text-sm font-medium">
              {t("password")}
            </label>
            <input
              id="auth-password"
              type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              className="mt-1.5 h-10 w-full rounded-md border border-border bg-background px-3 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled
            className="h-10 w-full cursor-not-allowed rounded-md bg-primary text-sm font-medium text-primary-foreground opacity-50"
          >
            {isLogin ? t("loginButton") : t("signupButton")}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          {isLogin ? t("noAccount") : t("haveAccount")}{" "}
          <Link
            href={isLogin ? "/signup" : "/login"}
            className="font-medium text-foreground underline decoration-accent underline-offset-4"
          >
            {isLogin ? t("signupTitle") : t("loginTitle")}
          </Link>
        </p>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";

import { companyProfile, modules } from "@/lib/erp-data";
import { cn } from "@/lib/utils";

type AuthView = "login" | "forgot" | "email-link" | "signup";

const previewStats = [
  { label: "ERP Modules", value: String(modules.length).padStart(2, "0") },
  { label: "Core Flows", value: "120+" },
  { label: "Active Roles", value: "17" },
];

export function LoginShell() {
  const [view, setView] = useState<AuthView>("login");
  const [showPassword, setShowPassword] = useState(false);

  const heading = useMemo(() => {
    if (view === "forgot") return "Forgot Password";
    if (view === "email-link") return "Login with Email Link";
    if (view === "signup") return "Create a Frappe Account";
    return "Login to Frappe";
  }, [view]);

  return (
    <div className="grid min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(244,114,182,0.18),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(56,189,248,0.18),_transparent_24%),linear-gradient(180deg,_#fffaf5_0%,_#f6f7fb_45%,_#eef2ff_100%)] lg:grid-cols-[1.08fr_0.92fr]">
      <section className="relative hidden overflow-hidden px-12 py-14 lg:flex lg:flex-col">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.78),rgba(255,255,255,0.28))]" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-[0_20px_50px_rgba(15,23,42,0.24)]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">ERP Frontend Replica</p>
            <h1 className="text-2xl font-semibold text-slate-950">{companyProfile.name}</h1>
          </div>
        </div>

        <div className="relative z-10 mt-14 max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-orange-500">Rich UI, same structure</p>
          <h2 className="mt-4 text-6xl font-semibold leading-[1.02] text-slate-950">
            ERP workspace experience with a stronger visual system.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Frontend prepared in Next.js and TypeScript with all key ERP modules represented in a scalable shell, keeping the original flow while elevating the look and feel.
          </p>
        </div>

        <div className="relative z-10 mt-12 grid max-w-2xl grid-cols-3 gap-4">
          {previewStats.map((item) => (
            <div key={item.label} className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-[0_16px_60px_rgba(15,23,42,0.08)] backdrop-blur">
              <p className="text-3xl font-semibold text-slate-950">{item.value}</p>
              <p className="mt-1 text-sm text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-auto rounded-[2rem] border border-white/70 bg-slate-950 p-7 text-white shadow-[0_24px_80px_rgba(15,23,42,0.28)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Available modules</p>
              <h3 className="mt-2 text-xl font-semibold">Operations snapshot</h3>
            </div>
            <div className="rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-slate-200">
              {companyProfile.environment}
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {modules.slice(0, 8).map((module) => (
              <div key={module.title} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="text-sm font-medium">{module.title}</p>
                <p className="mt-1 text-xs text-slate-400">{module.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-10 sm:px-10">
        <div className="w-full max-w-lg rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_32px_80px_rgba(148,163,184,0.22)] backdrop-blur sm:p-8">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Secure Access</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">{heading}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Matching the ERP entry flow with richer visual styling and future-ready structure.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-950 px-3 py-2 text-xs font-semibold text-white">
              {companyProfile.role}
            </div>
          </div>

          <div className="mb-8 grid grid-cols-4 gap-2 rounded-2xl bg-slate-100 p-1 text-xs font-medium text-slate-600">
            {[
              { id: "login", label: "Login" },
              { id: "forgot", label: "Forgot" },
              { id: "email-link", label: "Email Link" },
              { id: "signup", label: "Signup" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id as AuthView)}
                className={cn(
                  "rounded-xl px-3 py-2 transition",
                  view === tab.id ? "bg-white text-slate-950 shadow-sm" : "hover:text-slate-950",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {view === "signup" ? (
            <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="inline-flex rounded-full bg-slate-950 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Signup Disabled
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Signups have been disabled for this website. Frontend flow is preserved here exactly as a disabled state.
              </p>
              <button
                type="button"
                onClick={() => setView("login")}
                className="mt-6 inline-flex rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Back to Login
              </button>
            </div>
          ) : (
            <form className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
                <span className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    className="w-full bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400"
                    placeholder={view === "login" ? "jane@example.com" : "Email Address"}
                    type="email"
                    defaultValue="princebansalmansa@gmail.com"
                  />
                </span>
              </label>

              {view === "login" && (
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
                  <span className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                    <LockKeyhole className="h-4 w-4 text-slate-400" />
                    <input
                      className="w-full bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400"
                      placeholder="••••••"
                      type={showPassword ? "text" : "password"}
                      defaultValue="Princebansalmansa1@"
                    />
                    <button
                      type="button"
                      className="text-slate-500 transition hover:text-slate-950"
                      onClick={() => setShowPassword((current) => !current)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </span>
                </label>
              )}

              {view === "login" && (
                <div className="flex items-center justify-between text-sm">
                  <button type="button" onClick={() => setView("forgot")} className="text-slate-500 transition hover:text-slate-950">
                    Forgot Password?
                  </button>
                  <button type="button" onClick={() => setView("email-link")} className="text-slate-500 transition hover:text-slate-950">
                    Login with Email Link
                  </button>
                </div>
              )}

              <Link
                href="/home"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                {view === "forgot" ? "Reset Password" : view === "email-link" ? "Send login link" : "Login"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

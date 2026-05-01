"use client";

import Image from "next/image";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useActionState, useMemo, useState } from "react";

import { createRoleSession, type LoginActionState } from "@/app/login/actions";
import { companyProfile, modules } from "@/lib/erp-data";
import { getRoleCredentials, getRoleDefinition, roleDefinitions, type UserRole } from "@/lib/rbac";
import { cn } from "@/lib/utils";

type AuthView = "login" | "forgot" | "email-link" | "signup";

const previewStats = [
  { label: "ERP Modules", value: String(modules.length).padStart(2, "0") },
  { label: "Core Flows", value: "120+" },
  { label: "Active Roles", value: "03" },
];

const loginBackground = {
  backgroundImage:
    "radial-gradient(circle at top left, rgba(239,68,68,0.18), transparent 24%), radial-gradient(circle at top right, rgba(59,130,246,0.10), transparent 24%), linear-gradient(180deg, #fff8f6 0%, #f7f9fc 52%, #edf4ff 100%)",
};

const glassOverlay = {
  backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.88), rgba(255,255,255,0.52))",
};

export function LoginShell() {
  const [view, setView] = useState<AuthView>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>("super_admin");
  const [state, formAction] = useActionState<LoginActionState, FormData>(createRoleSession, { error: "" });

  const heading = useMemo(() => {
    if (view === "forgot") return "Forgot Password";
    if (view === "email-link") return "Login with Email Link";
    if (view === "signup") return "Create a Frappe Account";
    return "Login to Frappe";
  }, [view]);

  const activeRole = getRoleDefinition(selectedRole);
  const activeCredentials = getRoleCredentials(selectedRole);

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.08fr_0.92fr]" style={loginBackground}>
      <section className="relative hidden overflow-hidden px-12 py-14 lg:flex lg:flex-col">
        <div className="absolute inset-0" style={glassOverlay} />
        <div className="relative z-10 flex items-center gap-4">
          <div className="flex h-24 w-[260px] items-center justify-center rounded-[1.75rem] border border-white/70 bg-white/92 px-4 py-3 shadow-[0_22px_60px_rgba(15,23,42,0.18)] overflow-hidden">
            <Image src="/srv-logo.jpeg" alt="SRV Electricals" width={198} height={110} className="h-auto w-[198px] object-contain" priority />
          </div>
        </div>

        <div className="relative z-10 mt-14 max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-500">SRV Electricals ERP</p>
          <h2 className="mt-4 text-6xl font-semibold leading-[1.02] text-slate-950">Clean access for every ERP role.</h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">Structured login, clear hierarchy, and a sharper first impression for the SRV workspace.</p>
        </div>

        <div className="relative z-10 mt-12 grid max-w-2xl grid-cols-3 gap-4">
          {previewStats.map((item) => (
            <div key={item.label} className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-[0_16px_60px_rgba(15,23,42,0.08)] backdrop-blur">
              <p className="text-3xl font-semibold text-slate-950">{item.value}</p>
              <p className="mt-1 text-sm text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-auto rounded-[2rem] border border-white/70 bg-white/90 p-7 shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
              <div className="flex h-[72px] w-[132px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-2 py-1.5 shadow-sm overflow-hidden">
                <Image src="/srv-logo.jpeg" alt="SRV Electricals" width={108} height={64} className="h-auto w-[108px] object-contain" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Available modules</p>
                <h3 className="mt-1 text-xl font-semibold text-slate-950">Platform overview</h3>
              </div>
            </div>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-xs font-medium text-slate-600">
              {companyProfile.environment}
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {modules.slice(0, 8).map((module) => (
              <div key={module.title} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-sm font-medium text-slate-900">{module.title}</p>
                <p className="mt-1 text-xs text-slate-400">{module.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-10 sm:px-10">
        <div className="w-full max-w-lg rounded-[2rem] border border-white/70 bg-white/78 p-6 shadow-[0_32px_80px_rgba(15,23,42,0.18)] backdrop-blur sm:p-8">
          <div className="mb-6 rounded-[1.7rem] border border-slate-200 bg-[linear-gradient(135deg,#ffffff,#f8fbff)] p-4 shadow-[0_20px_60px_rgba(15,23,42,0.10)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400">SRV Access</p>
                <p className="mt-1 text-sm text-slate-600">Sign in to continue</p>
              </div>
              <div className="flex h-[76px] w-[170px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-3">
                <Image src="/srv-logo.jpeg" alt="SRV Electricals" width={132} height={74} className="h-auto w-[132px] object-contain" />
              </div>
            </div>
          </div>

          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Secure Access</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">{heading}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Choose role and continue.</p>
            </div>
            <div className="rounded-2xl bg-[linear-gradient(135deg,#ef4444,#f97316)] px-3 py-2 text-xs font-semibold text-white shadow-[0_12px_22px_rgba(239,68,68,0.16)]">
              {activeRole.label}
            </div>
          </div>

          <div className="mb-8 grid grid-cols-4 gap-2 rounded-2xl bg-slate-100/90 p-1.5 text-xs font-medium text-slate-600">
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
                  "rounded-xl px-3 py-2.5 transition",
                  view === tab.id ? "bg-white text-slate-950 shadow-[0_8px_20px_rgba(15,23,42,0.08)]" : "hover:bg-white/70 hover:text-slate-950",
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
            <form key={selectedRole} action={formAction} className="space-y-5">
              <input type="hidden" name="role" value={selectedRole} />

              <div>
                <span className="mb-2 block text-sm font-medium text-slate-700">Login Role</span>
                <div className="grid gap-3">
                  {roleDefinitions.map((role) => {
                    const selected = selectedRole === role.id;

                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setSelectedRole(role.id)}
                        className={cn(
                          "rounded-[1.45rem] border px-4 py-4 text-left transition",
                          selected
                            ? "border-slate-900 bg-[linear-gradient(135deg,#0f172a,#1e293b)] text-white shadow-[0_20px_45px_rgba(15,23,42,0.18)]"
                            : "border-slate-200 bg-[linear-gradient(135deg,#ffffff,#f8fafc)] text-slate-700 hover:border-slate-300 hover:shadow-[0_10px_24px_rgba(15,23,42,0.08)]",
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold">{role.label}</p>
                          <span
                            className={cn(
                              "rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
                              selected ? "bg-white/12 text-white" : "bg-slate-100 text-slate-500",
                            )}
                          >
                            {role.id.replace("_", " ")}
                          </span>
                        </div>
                        <p className={cn("mt-2 text-sm leading-6", selected ? "text-slate-200" : "text-slate-500")}>{role.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-[linear-gradient(135deg,#ffffff,#f8fafc)] px-4 py-4 text-sm text-slate-600">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold text-slate-900">Credentials</p>
                  <span className="rounded-full bg-red-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-600">
                    {activeRole.label}
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  <p className="rounded-xl bg-white px-3 py-2">Username: {activeCredentials.email}</p>
                  <p className="rounded-xl bg-white px-3 py-2">Password: {activeCredentials.password}</p>
                </div>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
                <span className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 shadow-sm">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    name="email"
                    className="w-full bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400"
                    placeholder={view === "login" ? "access@srvelectricals.com" : "Email Address"}
                    type="email"
                    defaultValue={activeCredentials.email}
                  />
                </span>
              </label>

              {view === "login" && (
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
                  <span className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 shadow-sm">
                    <LockKeyhole className="h-4 w-4 text-slate-400" />
                    <input
                      name="password"
                      className="w-full bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400"
                      placeholder="Enter password"
                      type={showPassword ? "text" : "password"}
                      defaultValue={activeCredentials.password}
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
                  <button type="button" onClick={() => setView("forgot")} className="font-medium text-slate-500 transition hover:text-slate-950">
                    Forgot Password?
                  </button>
                  <button type="button" onClick={() => setView("email-link")} className="font-medium text-slate-500 transition hover:text-slate-950">
                    Login with Email Link
                  </button>
                </div>
              )}

              {state.error ? (
                <div className="rounded-[1.4rem] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {state.error}
                </div>
              ) : null}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#ef4444,#f97316)] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(239,68,68,0.20)] transition hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_20px_36px_rgba(239,68,68,0.24)]"
              >
                {view === "forgot"
                  ? "Reset Password"
                  : view === "email-link"
                    ? "Send login link"
                    : `Login as ${activeRole.label}`}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

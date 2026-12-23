"use client";

export type ProjectId =
  | "authgate"
  | "payflow"
  | "clinicops"
  | "pulseapi"
  | "orderhub";

function WindowTopBar({
  url,
  dark = false,
}: {
  url: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between px-4 py-2.5 border-b ${
        dark
          ? "border-white/10 bg-white/[0.03]"
          : "border-slate-100 bg-slate-50/70"
      }`}
    >
      <div className="flex items-center gap-1.5">
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            dark ? "bg-white/25" : "bg-slate-300/90"
          }`}
        />
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            dark ? "bg-white/20" : "bg-slate-200"
          }`}
        />
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            dark ? "bg-white/15" : "bg-slate-200"
          }`}
        />
      </div>
      <span
        className={`rounded-full px-3.5 py-0.5 text-[10px] font-medium tracking-wide ${
          dark
            ? "bg-white/[0.07] text-white/60"
            : "bg-white text-slate-400 border border-slate-200/70"
        }`}
      >
        {url}
      </span>
      <span className="w-10" />
    </div>
  );
}

export function ProjectMockup({ id }: { id: ProjectId }) {
  // 1) AuthGate — Sleek Midnight Navy Glass Security Console
  if (id === "authgate") {
    return (
      <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#061c30] via-[#08243d] to-[#0b3354] text-white">
        <WindowTopBar url="authgate.internal" dark />
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 text-left">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#89c2e6]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#89c2e6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                Spring Security • RS256
              </span>
              <h4 className="mt-2 text-lg sm:text-xl font-extrabold tracking-tight">
                Zero-Trust Token Engine
              </h4>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-white/50 uppercase tracking-wider">
                Verify Latency
              </p>
              <p className="text-xl font-extrabold text-[#89c2e6]">14ms</p>
            </div>
          </div>

          {/* Clean metric strip */}
          <div className="grid grid-cols-3 gap-3 my-3">
            {[
              { label: "Active Sessions", value: "14,280" },
              { label: "Blocked Probes", value: "312" },
              { label: "Key Rotation", value: "100%" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-3 backdrop-blur-sm"
              >
                <p className="text-[9.5px] text-white/55">{m.label}</p>
                <p className="mt-1 text-base font-extrabold text-white">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          {/* Clean minimal endpoint rows */}
          <div className="space-y-2">
            {[
              { ep: "POST /api/v1/auth/refresh", tag: "200 OK", ok: true },
              { ep: "DELETE /api/v1/admin/keys", tag: "403 Guarded", ok: false },
            ].map((row) => (
              <div
                key={row.ep}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[11px]"
              >
                <span className="font-mono text-white/85">{row.ep}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-bold ${
                    row.ok
                      ? "bg-emerald-400/15 text-emerald-300"
                      : "bg-sky-400/20 text-[#89c2e6]"
                  }`}
                >
                  {row.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 2) PayFlow — Airy Pure-White Fintech Ledger Card
  if (id === "payflow") {
    return (
      <div className="flex h-full w-full flex-col bg-white text-[#062035]">
        <WindowTopBar url="payflow.api" />
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 text-left">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#0e476e]/70">
                Daily Settlement
              </p>
              <p className="mt-0.5 text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-[#062035]">
                ₱284,900
                <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600 align-middle">
                  +14.2%
                </span>
              </p>
            </div>
            <span className="rounded-full bg-[#e5ebf1] px-3 py-1 text-[10px] font-bold text-[#062035]">
              Idempotent ON
            </span>
          </div>

          {/* Clean smooth bar chart */}
          <div className="my-3 flex h-[92px] items-end justify-between gap-2.5 rounded-2xl bg-[#f4f8fc] px-4 py-3.5">
            {[
              { d: "Mon", h: 42 },
              { d: "Tue", h: 64 },
              { d: "Wed", h: 52 },
              { d: "Thu", h: 78 },
              { d: "Fri", h: 96, active: true },
              { d: "Sat", h: 72 },
              { d: "Sun", h: 60 },
            ].map((b) => (
              <div
                key={b.d}
                className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end"
              >
                <div
                  className={`w-full rounded-t-lg transition-all ${
                    b.active ? "bg-[#062035]" : "bg-[#89c2e6]"
                  }`}
                  style={{ height: `${b.h}%` }}
                />
                <span className="text-[9px] font-medium text-slate-400">
                  {b.d}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>
              Duplicates Prevented:{" "}
              <strong className="text-[#062035]">0 errors</strong>
            </span>
            <span>
              P99 Latency: <strong className="text-[#0e476e]">22ms</strong>
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 3) ClinicOps — Soft Sky-Tinted Airy Booking Portal
  if (id === "clinicops") {
    return (
      <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#f4f9fe] via-white to-[#eaf4fc] text-[#062035]">
        <WindowTopBar url="clinicops.app" />
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 text-left">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#1e62a0]">
                RBAC Patient Portal
              </p>
              <h4 className="mt-0.5 text-lg sm:text-xl font-extrabold tracking-tight">
                Appointment Schedule
              </h4>
            </div>
            <span className="rounded-full bg-[#062035] px-3 py-1 text-[10px] font-bold text-white">
              36 Slots Today
            </span>
          </div>

          {/* Crisp clean calendar pills */}
          <div className="my-3 rounded-2xl border border-[#dce9f5] bg-white p-3.5 shadow-sm">
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 14 }, (_, i) => (
                <span
                  key={i}
                  className={`flex h-7 items-center justify-center rounded-lg text-[10px] font-bold ${
                    i === 4 || i === 9
                      ? "bg-[#062035] text-white shadow-sm"
                      : i % 3 === 0
                        ? "bg-[#89c2e6]/40 text-[#062035]"
                        : "bg-slate-50 text-slate-500"
                  }`}
                >
                  {i + 10}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#dce9f5] bg-white/90 px-4 py-2.5 text-[11px]">
            <span className="font-bold text-[#062035]">
              Dr. M. Santos • General Consultation
            </span>
            <span className="rounded-full bg-[#89c2e6]/35 px-2.5 py-0.5 text-[10px] font-bold text-[#062035]">
              10:30 AM
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 4) PulseAPI — Deep Ocean Blue WAF & AppSec Telemetry Card
  if (id === "pulseapi") {
    return (
      <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#0b3354] via-[#0e446b] to-[#08243d] text-white">
        <WindowTopBar url="pulse-guard.sec" dark />
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 text-left">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#89c2e6]">
                OWASP API Defense
              </p>
              <h4 className="mt-0.5 text-lg sm:text-xl font-extrabold tracking-tight">
                Active Security Filter Chain
              </h4>
            </div>
            <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[10px] font-bold text-emerald-300">
              99.99% SLA
            </span>
          </div>

          <div className="my-3 space-y-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
            {[
              { name: "Bucket4j Rate Limiter", pct: "86%", val: "420 req/s" },
              { name: "SQLi & XSS Sanitizer", pct: "96%", val: "19 blocked" },
              { name: "Strict CORS & CSP Headers", pct: "100%", val: "Enforced" },
            ].map((rule) => (
              <div key={rule.name}>
                <div className="flex justify-between text-[10.5px] font-semibold text-white/85 mb-1.5">
                  <span>{rule.name}</span>
                  <span className="text-[#89c2e6]">{rule.val}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#38bdf8] to-[#bae6fd]"
                    style={{ width: rule.pct }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-white/60">
            <span className="font-mono">Spring Filter Chain • Redis</span>
            <span className="font-bold text-emerald-300">0 breaches</span>
          </div>
        </div>
      </div>
    );
  }

  // 5) OrderHub — Crisp Minimal Inventory & Demand Card
  return (
    <div className="flex h-full w-full flex-col bg-white text-[#062035]">
      <WindowTopBar url="orderhub.vercel.app" />
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 text-left">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Inventory &amp; POS Pipeline
            </p>
            <h4 className="mt-0.5 text-lg sm:text-xl font-extrabold tracking-tight">
              1,248 Active SKUs
            </h4>
          </div>
          <span className="rounded-full bg-rose-50 px-3 py-1 text-[10px] font-bold text-rose-600">
            6 Low Stock
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-3">
          {[
            { stage: "Queued", val: "28", cls: "bg-[#f4f8fc] text-[#062035]" },
            { stage: "Processing", val: "14", cls: "bg-[#89c2e6]/35 text-[#062035]" },
            { stage: "Fulfilled", val: "412", cls: "bg-[#062035] text-white" },
          ].map((col) => (
            <div key={col.stage} className={`rounded-2xl p-3.5 ${col.cls}`}>
              <p className="text-[10px] font-semibold opacity-70">{col.stage}</p>
              <p className="mt-1 text-xl font-extrabold">{col.val}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl bg-[#f4f8fc] px-4 py-2.5 text-[11px]">
          <span className="font-semibold text-slate-600">
            PostgreSQL Optimistic Locking
          </span>
          <span className="font-bold text-emerald-600">Synced 2m ago</span>
        </div>
      </div>
    </div>
  );
}

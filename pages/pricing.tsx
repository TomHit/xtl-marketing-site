import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import SiteLayout from "../components/SiteLayout";
import RequestAccessModal from "../components/RequestAccessModal";

type PlanKey = "Signals" | "MyBots" | "Automation";

const PLANS: {
  key: PlanKey;
  t: string;
  href: string;
  desc: string;
  items: string[];
  badge?: string;
  featured?: boolean;
}[] = [
  {
    key: "Signals",
    t: "Signals",
    href: "/offerings/signals",
    desc: "For discretionary traders who want structured trade ideas, confirmation-based entries, and defined risk context.",
    items: [
      "Opportunity feed with direction & context",
      "Confirmed BUY / SELL entries",
      "Stop-loss & target visibility",
      "Discord alerts for entry & outcome",
    ],
  },
  {
    key: "MyBots",
    t: "MyBots",
    href: "/offerings/mybots",
    desc: "For users who want rule-based execution with full control over strategy parameters and risk behaviour.",
    items: [
      "Strategy configuration & parameters",
      "Local installer / agent execution",
      "Repeatable, rules-first behaviour",
      "Pause / resume anytime",
    ],
    badge: "Most requested",
    featured: true,
  },
  {
    key: "Automation",
    t: "Automation",
    href: "/offerings/automation",
    desc: "For experienced users ready for hands-free execution with predefined guardrails and monitoring.",
    items: [
      "End-to-end execution & monitoring",
      "SL / TP & exit management",
      "Designed for scaling strategies",
    ],
  },
];

export default function PricingPage() {
  const [openPlan, setOpenPlan] = useState<null | PlanKey>(null);

  return (
    <>
      <Head>
        <title>Access &amp; Plans — XauTrendLab</title>
        <meta
          name="description"
          content="XauTrendLab uses a controlled-access model — Signals, MyBots, and Automation. Pricing is quoted per setup; request access to get started. A software platform, not financial advice."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>
        <RequestAccessModal
          open={openPlan !== null}
          planLabel={(openPlan || "Signals") as PlanKey}
          onClose={() => setOpenPlan(null)}
        />

        {/* ── HERO INTRO ── */}
        <section className="mx-auto max-w-7xl px-6 pt-20 pb-12">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Access &amp; plans</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Not open sign-up.<br /><span className="text-[#D4A843]">Controlled access.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              Access is granted in stages to keep the platform stable and the experience consistent. Pick the tier
              that fits how you trade and request access — we&apos;ll quote pricing around your setup. No public price
              list, no pressure.
            </p>
          </div>
        </section>

        {/* ── PLANS ── */}
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <div className="grid gap-6 md:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.key}
                className={`relative rounded-2xl border p-8 flex flex-col ${
                  plan.featured
                    ? "border-[#D4A843]/40 bg-gradient-to-b from-[#D4A843]/[0.06] to-transparent"
                    : "border-white/[0.07] bg-white/[0.03]"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D4A843] text-black text-[11px] font-bold px-4 py-1 rounded-full font-display whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div className="text-xs text-white/30 tracking-widest uppercase font-medium mb-3">{plan.t} access</div>
                <p className="text-sm text-white/50 leading-relaxed">{plan.desc}</p>

                <div className="h-px bg-white/[0.06] my-6" />

                <ul className="flex flex-col gap-3 flex-1">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843] flex-shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-2.5">
                  <button
                    onClick={() => setOpenPlan(plan.key)}
                    className={`rounded-xl py-3 text-center text-sm font-bold font-display transition-all ${
                      plan.featured
                        ? "bg-[#D4A843] text-black hover:bg-[#E8C050]"
                        : "border border-white/[0.12] text-white/70 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    Request access
                  </button>
                  <Link
                    href={plan.href}
                    className="rounded-xl py-3 text-center text-sm font-medium text-white/40 hover:text-white/70 transition-colors"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* ── WHY ACCESS CODES ── */}
          <div className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8 md:p-10">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Why access codes?</div>
                <h3 className="font-display text-xl font-bold text-white">
                  Private access keeps the platform stable and safe
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  XTL uses a private access model to prevent misuse, control system load, and make sure users
                  understand the risks of automated and semi-automated trading. After approval, you receive a private
                  access code to log in.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {[
                  "Prevents system overload and execution degradation",
                  "Ensures users understand automated-trading risks",
                  "Keeps the experience consistent across all users",
                ].map((t) => (
                  <div
                    key={t}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-white/60"
                  >
                    <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── EXISTING USERS ── */}
          <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-display text-sm font-bold text-white">Already have an access code?</div>
              <div className="mt-0.5 text-xs text-white/40">Log in directly to the live preview.</div>
            </div>
            <Link
              href="/login?next=preview"
              className="rounded-xl border border-white/[0.12] px-6 py-3 text-center text-sm font-medium text-white/70 hover:border-white/25 hover:text-white transition-all whitespace-nowrap"
            >
              Enter access code →
            </Link>
          </div>

          {/* ── DISCLAIMER ── */}
          <p className="mt-8 text-xs text-white/30 text-center leading-relaxed max-w-2xl mx-auto">
            XTL is a software platform you operate — not financial advice, and not a managed account. Nothing on this
            page is a performance claim. Trading Gold and forex carries substantial risk; use defined risk and
            appropriate position sizing.{" "}
            <Link href="/risk-disclosure" className="underline underline-offset-2 hover:text-white/60">
              Risk disclosure
            </Link>.
          </p>
        </section>
      </SiteLayout>
    </>
  );
}

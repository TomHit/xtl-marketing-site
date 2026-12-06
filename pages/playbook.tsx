import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../components/SiteLayout";

// ─── Data ─────────────────────────────────────────────────────────────────────
const PRINCIPLES = [
  {
    t: "Wait for confirmation",
    d: "A setup appearing in the feed is not a signal to act. The platform separates observation from action — only a confirmed entry is actionable.",
  },
  {
    t: "Respect frozen levels",
    d: "Once an entry is confirmed, stop-loss and target are set. Don't adjust them mid-trade — the whole system is built around that discipline.",
  },
  {
    t: "Let outcomes resolve",
    d: "Every opportunity ends as HIT, SL_HIT, or EXPIRED. There's no manual override. Trust the process and review the history.",
  },
];

const LIFECYCLE = [
  {
    k: "01",
    label: "SETUP",
    t: "An opportunity appears",
    d: "The platform identifies a potential setup and publishes it to the feed. This is context — not a call to action. Read the rationale, note the direction, and wait.",
    note: "No entry yet. Observe only.",
  },
  {
    k: "02",
    label: "CONFIRMATION",
    t: "Entry conditions are met",
    d: "When confirmation conditions are satisfied, the platform generates an actionable BUY or SELL signal. SL and TP levels are attached at this point and frozen.",
    note: "This is when you act.",
  },
  {
    k: "03",
    label: "ACTIVE",
    t: "Trade is live",
    d: "The opportunity is now active with frozen stop-loss and target levels. Hold position according to your pre-defined risk. Don't move the SL.",
    note: "Levels are locked. Stay disciplined.",
  },
  {
    k: "04",
    label: "OUTCOME",
    t: "Resolution",
    d: "The opportunity closes as HIT (target reached), SL_HIT (stop triggered), or EXPIRED (neither level reached in the time window). Every outcome is logged.",
    note: "Review, don't react.",
  },
];

const FEED_TIPS = [
  {
    t: "Direction tells you bias",
    d: "Each opportunity shows LONG or SHORT — the platform's directional read based on current conditions, not a guaranteed move.",
  },
  {
    t: "Rationale gives context",
    d: "Every setup includes the reasoning behind it. Read it before the entry confirms — it helps you understand what the platform is seeing.",
  },
  {
    t: "Status tells you where it is",
    d: "Setup, Confirmation, Active, or Outcome. Glance at status first so you know whether action is required.",
  },
  {
    t: "History is your feedback loop",
    d: "Closed opportunities (HIT / SL_HIT / EXPIRED) are preserved. Review them regularly to understand platform behaviour and refine your process.",
  },
];

const ALERTS = [
  { event: "Entry confirmed", what: "BUY or SELL signal with SL and TP levels" },
  { event: "Target hit", what: "Outcome recorded as HIT" },
  { event: "Stop hit", what: "Outcome recorded as SL_HIT" },
  { event: "Opportunity expired", what: "Outcome recorded as EXPIRED" },
];

// ─── Components ───────────────────────────────────────────────────────────────
function SectionTitle({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">{eyebrow}</div>
      <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white">{title}</h2>
      {desc ? <p className="mt-4 text-white/40 leading-relaxed">{desc}</p> : null}
    </div>
  );
}

function Card({ t, d }: { t: string; d: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7 hover:border-white/[0.12] transition-colors">
      <div className="font-display text-base font-bold text-white mb-2">{t}</div>
      <div className="text-sm leading-relaxed text-white/50">{d}</div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PlaybookPage() {
  return (
    <>
      <Head>
        <title>Playbook — XauTrendLab</title>
        <meta
          name="description"
          content="How to use XauTrendLab with discipline: the signal lifecycle (Setup → Confirmation → Active → Outcome), how to read the opportunity feed, and the principles behind the platform. A software platform, not financial advice."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>

        {/* ── HERO ── */}
        <section className="mx-auto max-w-7xl px-6 pt-20 pb-16">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Playbook</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              How to use XTL with <span className="text-[#D4A843]">discipline.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed mb-8">
              XTL is built around a structured process. This page explains how the signal lifecycle works, how to
              read the opportunity feed, and the principles that make the platform effective.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <Link href="/contact"
                className="rounded-xl bg-[#D4A843] px-7 py-3.5 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                Request access →
              </Link>
              <Link href="/product"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                Product overview
              </Link>
            </div>
            <Link href="/login?next=preview" className="text-xs text-white/35 hover:text-white/70 transition-colors">
              View live preview →
            </Link>
          </div>
        </section>

        {/* ── PRINCIPLES ── */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <SectionTitle
              eyebrow="Principles"
              title="Three rules the process is built on"
              desc="Before the mechanics, these are the principles the platform is built around — and the ones you should trade around."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PRINCIPLES.map((x) => (
                <Card key={x.t} t={x.t} d={x.d} />
              ))}
            </div>
          </div>
        </section>

        {/* ── SIGNAL LIFECYCLE ── */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <SectionTitle
              eyebrow="Signal lifecycle"
              title="From setup to outcome, step by step"
              desc="Every opportunity moves through four stages. Knowing the stage tells you exactly what to do — and what not to do."
            />
            <div className="mt-10 space-y-4">
              {LIFECYCLE.map((x) => (
                <div key={x.k} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 md:p-8">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
                    {/* Step number + label */}
                    <div className="flex-shrink-0 md:w-36">
                      <div className="font-display text-4xl font-black text-white/[0.08] leading-none">{x.k}</div>
                      <div className="mt-2 font-mono text-[10px] font-semibold tracking-widest text-[#D4A843]">{x.label}</div>
                    </div>
                    {/* Content */}
                    <div className="flex-1">
                      <div className="font-display text-base font-bold text-white">{x.t}</div>
                      <div className="mt-2 text-sm leading-relaxed text-white/50">{x.d}</div>
                    </div>
                    {/* Note pill */}
                    <div className="flex-shrink-0">
                      <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/50">
                        {x.note}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── READING THE FEED ── */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <SectionTitle
              eyebrow="Opportunity feed"
              title="How to read what the platform shows you"
              desc="The feed is a live stream of setups and active opportunities. Here's what each element means and how to use it."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {FEED_TIPS.map((x) => (
                <Card key={x.t} t={x.t} d={x.d} />
              ))}
            </div>
          </div>
        </section>

        {/* ── ALERTS ── */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <SectionTitle
              eyebrow="Discord alerts"
              title="Alerts fire on meaningful events only"
              desc="No noise — alerts are sent at the moments that actually need your attention."
            />
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.07]">
              {ALERTS.map((x, i) => (
                <div key={x.event}
                  className={`flex items-center justify-between px-6 py-4 text-sm ${
                    i !== ALERTS.length - 1 ? "border-b border-white/[0.06]" : ""
                  }`}>
                  <div className="font-display font-semibold text-white">{x.event}</div>
                  <div className="font-mono text-xs text-white/40">{x.what}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CLOSING CTA ── */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8 md:p-12">
              <div className="max-w-2xl">
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">Ready</div>
                <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white">
                  Put the playbook into practice
                </h2>
                <p className="mt-4 text-white/40 leading-relaxed">
                  The opportunity feed runs continuously. Get access, watch the setups, and wait for confirmation
                  before acting.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/contact"
                    className="rounded-xl bg-[#D4A843] px-7 py-3.5 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                    Request access →
                  </Link>
                  <Link href="/pricing"
                    className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                    Pricing
                  </Link>
                  <Link href="/faq"
                    className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                    FAQs →
                  </Link>
                </div>
                <p className="mt-6 text-xs text-white/30 leading-relaxed">
                  XTL is a software platform you operate — not financial advice, and not a managed account. Trading
                  Gold and forex carries substantial risk; use defined risk and appropriate position sizing.{" "}
                  <Link href="/risk-disclosure" className="underline underline-offset-2 hover:text-white/60">
                    Risk disclosure
                  </Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

      </SiteLayout>
    </>
  );
}

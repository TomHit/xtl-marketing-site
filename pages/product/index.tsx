import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../../components/SiteLayout";

const APP_ORIGIN = "https://app.xautrendlab.com";

type Item = { t: string; d: string };

// ─── Overview ────────────────────────────────────────────────────────────────
const PILLARS: Item[] = [
  {
    t: "Structured signal lifecycle",
    d: "Every opportunity follows the same path — Setup → Confirmation → Active → Outcome. No ambiguous in-between states.",
  },
  {
    t: "Risk defined at the point of action",
    d: "Stop-loss and target are attached the moment an entry is confirmed, then frozen so tracking stays consistent.",
  },
  {
    t: "Deterministic outcomes",
    d: "Opportunities resolve cleanly as HIT, SL_HIT, or EXPIRED by price and time rules — no moving goalposts.",
  },
  {
    t: "Event-driven alerts",
    d: "Discord alerts fire only on meaningful events (entry / exit), so you get signal, not noise.",
  },
];

// ─── Signal lifecycle ─────────────────────────────────────────────────────────
const FLOW = [
  { k: "01", t: "Setup", d: "A setup is identified and published as an opportunity. Context only — not yet actionable." },
  { k: "02", t: "Confirmation", d: "The platform waits for its confirmation conditions before producing an actionable BUY / SELL entry." },
  { k: "03", t: "Active", d: "On entry, stop-loss and target are frozen so the trade is tracked and evaluated consistently." },
  { k: "04", t: "Outcome", d: "The opportunity resolves deterministically as HIT, SL_HIT, or EXPIRED." },
];

// ─── Architecture ─────────────────────────────────────────────────────────────
const ARCH: Item[] = [
  {
    t: "Client–agent model",
    d: "Your strategy configuration stays on your machine. A local agent handles broker API calls — no cloud intermediary in the execution path.",
  },
  {
    t: "Broker agnostic",
    d: "Connects directly to MT4 / MT5 brokers. No proprietary exchange or account required.",
  },
  {
    t: "Strategy isolation",
    d: "Each strategy instance runs in its own context. One misconfigured bot can't affect others running alongside it.",
  },
  {
    t: "Audit log",
    d: "Full execution history with timestamps, signal state, and decision context — exportable for review.",
  },
];

// ─── Capabilities ─────────────────────────────────────────────────────────────
const CAPABILITIES: Item[] = [
  {
    t: "Opportunity feed",
    d: "A live stream of setups with direction, context, and the rationale behind each one.",
  },
  {
    t: "Entry confirmation",
    d: "Actionable BUY / SELL signals appear only after confirmation — built to stop chase-based entries.",
  },
  {
    t: "SL / TP visibility",
    d: "Risk and target levels are shown consistently across the dashboard and alerts once an entry is confirmed.",
  },
  {
    t: "Audit-friendly history",
    d: "Closed opportunities are recorded as HIT / SL_HIT / EXPIRED for review and process improvement.",
  },
];

// ─── Security ─────────────────────────────────────────────────────────────────
const SECURITY: Item[] = [
  {
    t: "Local execution",
    d: "Bots run on your machine or VPS via the installer / agent. You own the runtime — nothing executes on our servers.",
  },
  {
    t: "Guardrails",
    d: "Execution respects your risk limits: SL / TP, trailing behaviour, and strategy-level constraints enforced at runtime.",
  },
  {
    t: "Transparency",
    d: "Every signal decision is logged with full context, so you always know what the platform did and why.",
  },
  {
    t: "No credential exposure",
    d: "Your broker credentials and strategy logic never leave your machine. The platform has zero order access on its end.",
  },
];

// ─── Shared components ────────────────────────────────────────────────────────
function SectionTitle({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">{eyebrow}</div>
      <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white">{title}</h2>
      {desc ? <p className="mt-4 text-white/40 leading-relaxed">{desc}</p> : null}
    </div>
  );
}

function Card({ t, d }: Item) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7 hover:border-white/[0.12] transition-colors">
      <div className="font-display text-base font-bold text-white mb-2">{t}</div>
      <div className="text-sm leading-relaxed text-white/50">{d}</div>
    </div>
  );
}

function FlowCard({ k, t, d }: { k: string; t: string; d: string }) {
  return (
    <div className="bg-white/[0.03] p-8 border-r border-white/[0.06] last:border-r-0">
      <div className="font-display text-6xl font-black text-white/[0.06] leading-none mb-5">{k}</div>
      <div className="font-display text-xl font-bold text-white mb-2.5">{t}</div>
      <p className="text-sm leading-relaxed text-white/50">{d}</p>
    </div>
  );
}

function StatChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
      <div className="font-mono text-[10px] text-white/30 tracking-widest uppercase">{label}</div>
      <div className="mt-1 text-sm font-semibold text-white font-display">{value}</div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProductPage() {
  return (
    <>
      <Head>
        <title>Product — XauTrendLab</title>
        <meta
          name="description"
          content="XauTrendLab shows the full life of every signal — setup, confirmed entry with frozen stop-loss and target, and a deterministic outcome. Local execution, broker-agnostic, fully auditable. A software platform, not financial advice."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>

        {/* ── HERO / OVERVIEW ── */}
        <section id="overview" className="mx-auto max-w-7xl px-6 pt-20 pb-16">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Product</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Every signal, its risk,<br />and how it <span className="text-[#D4A843]">resolved.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed mb-8">
              XauTrendLab shows the full life of each opportunity: a setup, a confirmed entry with stop-loss and
              target frozen in place, and a clean, deterministic outcome — plus event-driven alerts and a history
              you can actually review.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <Link href="/contact"
                className="rounded-xl bg-[#D4A843] px-7 py-3.5 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                Request access →
              </Link>
              <Link href="#lifecycle"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                See how it works
              </Link>
            </div>
            <a href={`${APP_ORIGIN}/login`} target="_blank" rel="noreferrer"
              className="text-xs text-white/35 hover:text-white/70 transition-colors">
              Already have access? Log in →
            </a>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <StatChip label="Lifecycle" value="Setup → Entry → Outcome" />
              <StatChip label="Risk levels" value="Frozen at entry" />
              <StatChip label="Alerts" value="Discord · event-driven" />
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {PILLARS.map((x) => (
              <Card key={x.t} t={x.t} d={x.d} />
            ))}
          </div>
        </section>

        {/* ── SIGNAL LIFECYCLE ── */}
        <section id="lifecycle" className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <SectionTitle
              eyebrow="Process"
              title="A lifecycle that separates setup from action"
              desc="XTL distinguishes an opportunity (a setup) from an actionable entry. Once an entry is confirmed, levels are frozen and the outcome is evaluated deterministically — so every trade is judged by the same rules."
            />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-4 rounded-2xl border border-white/[0.07] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
              {FLOW.map((x) => (
                <FlowCard key={x.k} k={x.k} t={x.t} d={x.d} />
              ))}
            </div>
          </div>
        </section>

        {/* ── ARCHITECTURE ── */}
        <section id="architecture" className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <SectionTitle
              eyebrow="Architecture"
              title="Built for control, not convenience"
              desc="XTL runs where you run it. Execution logic, broker credentials, and strategy state are designed never to leave your environment."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {ARCH.map((x) => (
                <Card key={x.t} t={x.t} d={x.d} />
              ))}
            </div>
          </div>
        </section>

        {/* ── CAPABILITIES ── */}
        <section id="capabilities" className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <SectionTitle
              eyebrow="Capabilities"
              title="Core functionality for real workflows"
              desc="Practical by design: clear context, actionable events, and a history you can review and learn from."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {CAPABILITIES.map((x) => (
                <Card key={x.t} t={x.t} d={x.d} />
              ))}
            </div>
          </div>
        </section>

        {/* ── SECURITY & EXECUTION ── */}
        <section id="security" className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8 md:p-12">
              <SectionTitle
                eyebrow="Security & execution"
                title="Under your control, and predictable"
                desc="XTL keeps execution in your hands and its behaviour predictable. Your strategy settings define what the platform can and cannot do."
              />

              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {SECURITY.map((x) => (
                  <Card key={x.t} t={x.t} d={x.d} />
                ))}
              </div>

              {/* Transparency checklist */}
              <div className="mt-12">
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">
                  Transparency checklist
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {[
                    "Actionable BUY / SELL only after confirmation",
                    "Stop-loss and target frozen at entry",
                    "Outcome states: HIT / SL_HIT / EXPIRED",
                    "Discord alerts on entry and exit events",
                    "Consistent presentation across dashboard and alerts",
                    "Clean history for review and refinement",
                  ].map((t) => (
                    <div key={t}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-white/60">
                      <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-3">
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
                Nothing on this page is a performance claim. XTL is a software platform you operate — not financial
                advice, and not a managed account. Trading Gold and forex carries substantial risk; use defined risk
                and appropriate position sizing.{" "}
                <Link href="/risk-disclosure" className="underline underline-offset-2 hover:text-white/60">
                  Risk disclosure
                </Link>.
              </p>
            </div>
          </div>
        </section>

      </SiteLayout>
    </>
  );
}

import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../../components/SiteLayout";

type Offering = {
  key: string;
  t: string;
  href: string;
  tag: string;
  desc: string;
  items: string[];
  featured?: boolean;
};

const OFFERINGS: Offering[] = [
  {
    key: "signals",
    t: "Signals",
    href: "/offerings/signals",
    tag: "Discretionary",
    desc: "Structured trade ideas with confirmation-based entries and defined risk. You stay in the driver's seat and place the trades yourself.",
    items: [
      "Opportunity feed with direction & context",
      "Confirmed BUY / SELL entries",
      "Stop-loss & target visibility",
      "Discord alerts for entry & outcome",
    ],
  },
  {
    key: "mybots",
    t: "MyBots",
    href: "/offerings/mybots",
    tag: "Rule-based",
    desc: "Rule-based execution with full control over your strategy parameters and risk behaviour — repeatable and hands-on.",
    items: [
      "Strategy configuration & parameters",
      "Local installer / agent execution",
      "Repeatable, rules-first behaviour",
      "Pause / resume anytime",
    ],
    featured: true,
  },
  {
    key: "automation",
    t: "Automation",
    href: "/offerings/automation",
    tag: "Hands-free",
    desc: "Hands-free execution with predefined guardrails and monitoring — built for experienced users scaling strategies.",
    items: [
      "End-to-end execution & monitoring",
      "SL / TP & exit management",
      "Designed for scaling strategies",
    ],
  },
];

export default function OfferingsPage() {
  return (
    <>
      <Head>
        <title>Offerings — XauTrendLab</title>
        <meta
          name="description"
          content="Three ways to trade with XauTrendLab: Signals (discretionary), MyBots (rule-based), and Automation (hands-free) — the same confirmation-based engine, with as much or as little control as you want. A software platform, not financial advice."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>

        {/* ── HERO ── */}
        <section className="mx-auto max-w-7xl px-6 pt-20 pb-12">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Offerings</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Three ways to<br />trade with <span className="text-[#D4A843]">XTL.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              From discretionary signals to rule-based bots to full automation — the same confirmation-based engine,
              with as much or as little control as you want.
            </p>
          </div>

          {/* progression strip */}
          <div className="mt-10 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-widest uppercase">
            <span className="text-white/40">Signals</span>
            <span className="text-[#D4A843]">→</span>
            <span className="text-white/40">MyBots</span>
            <span className="text-[#D4A843]">→</span>
            <span className="text-white/40">Automation</span>
            <span className="text-white/25 normal-case tracking-normal ml-2">more automation, less hands-on</span>
          </div>
        </section>

        {/* ── OFFERINGS ── */}
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <div className="grid gap-6 md:grid-cols-3">
            {OFFERINGS.map((o) => (
              <div
                key={o.key}
                className={`relative rounded-2xl border p-8 flex flex-col ${
                  o.featured
                    ? "border-[#D4A843]/40 bg-gradient-to-b from-[#D4A843]/[0.06] to-transparent"
                    : "border-white/[0.07] bg-white/[0.03]"
                }`}
              >
                {o.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D4A843] text-black text-[11px] font-bold px-4 py-1 rounded-full font-display whitespace-nowrap">
                    Most requested
                  </div>
                )}

                <div className="flex items-center justify-between mb-3">
                  <div className="font-display text-xl font-black text-white">{o.t}</div>
                  <span className="font-mono text-[10px] text-white/40 tracking-widest uppercase border border-white/[0.1] rounded px-2 py-0.5">
                    {o.tag}
                  </span>
                </div>

                <p className="text-sm text-white/50 leading-relaxed">{o.desc}</p>

                <div className="h-px bg-white/[0.06] my-6" />

                <ul className="flex flex-col gap-3 flex-1">
                  {o.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843] flex-shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href={o.href}
                  className={`mt-8 rounded-xl py-3 text-center text-sm font-bold font-display transition-all ${
                    o.featured
                      ? "bg-[#D4A843] text-black hover:bg-[#E8C050]"
                      : "border border-white/[0.12] text-white/70 hover:border-white/25 hover:text-white"
                  }`}
                >
                  Explore {o.t} →
                </Link>
              </div>
            ))}
          </div>

          {/* ── CLOSING CTA ── */}
          <div className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8 md:p-10">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Not sure which fits?</div>
                <h3 className="font-display text-xl font-bold text-white">
                  Start with Signals, grow into Automation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  Most users begin discretionary and add automation as they build confidence in the process. Request
                  access and we&apos;ll help you pick the right starting point.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
                <Link
                  href="/pricing"
                  className="rounded-xl bg-[#D4A843] px-7 py-3.5 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display"
                >
                  Request access →
                </Link>
                <Link
                  href="/product"
                  className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all"
                >
                  How it works
                </Link>
              </div>
            </div>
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

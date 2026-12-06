import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../components/SiteLayout";

const FAQ = [
  {
    q: "What is XauTrendLab?",
    a: "XauTrendLab is a confirmation-based trading platform built to support disciplined decision-making. It provides structured opportunities, confirmation-based entries, defined risk levels, and deterministic outcome tracking. It's built to reduce ambiguity — not to promise performance.",
  },
  {
    q: "Is XauTrendLab a signal service?",
    a: "No. XTL is not a broadcast-style signal service. Opportunities appear first as setups and become actionable only after confirmation. That distinction is intentional — it's designed to avoid impulsive or hindsight-driven trading.",
  },
  {
    q: "How are BUY and SELL entries generated?",
    a: "Entries are generated only after predefined confirmation conditions are met. The platform separates identifying an opportunity from the moment an entry becomes actionable, which helps avoid chasing extended price moves.",
  },
  {
    q: "When are stop-loss and target levels set?",
    a: "Stop-loss and target are attached at the point of a confirmed entry and then frozen. They don't move during the lifecycle of an active opportunity, which keeps evaluation consistent and outcomes transparent.",
  },
  {
    q: "Do stop-loss or targets ever change after entry?",
    a: "No. Once an opportunity becomes active, its stop-loss and target remain fixed until it resolves as HIT, SL_HIT, or EXPIRED.",
  },
  {
    q: "What do HIT, SL_HIT, and EXPIRED mean?",
    a: "HIT means the target level was reached. SL_HIT means the stop-loss was reached. EXPIRED means the opportunity closed on time or rule-based conditions without reaching either level.",
  },
  {
    q: "Does XauTrendLab guarantee profits?",
    a: "No. XTL makes no performance guarantees. Trading involves risk and losses are possible. The platform is designed to provide structure and clarity, not certainty.",
  },
  {
    q: "Is this automated trading?",
    a: "XTL supports multiple workflows. Some users act manually on signals; others use rule-based or automated execution via local agents. Automation is optional and always under your control.",
  },
  {
    q: "Does XauTrendLab place trades or hold funds?",
    a: "No. XTL does not custody funds and does not place trades without your explicit authorization. Execution runs locally under your own rules.",
  },
  {
    q: "Why is access controlled?",
    a: "Access is intentionally gated to ensure system stability, responsible usage, and a proper understanding of risk — especially for automated or semi-automated workflows.",
  },
  {
    q: "How do alerts work?",
    a: "Alerts are event-driven. You're notified when an entry is confirmed and when an opportunity exits — which reduces noise compared with constant price or signal updates.",
  },
  {
    q: "Who is XauTrendLab designed for?",
    a: "Traders who value structure, defined risk, and repeatable processes. It isn't intended for users seeking guaranteed returns or high-frequency scalping tools.",
  },
];

export default function FaqPage() {
  return (
    <>
      <Head>
        <title>FAQ — XauTrendLab</title>
        <meta
          name="description"
          content="Answers about XauTrendLab's methodology, access model, and risk — a confirmation-based trading platform for Gold and forex. A software platform, not financial advice."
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
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">FAQ</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Questions, <span className="text-[#D4A843]">answered.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              The common questions about methodology, access, and risk. Can&apos;t find yours?{" "}
              <Link href="/contact" className="text-white/70 underline underline-offset-2 hover:text-white">
                Get in touch
              </Link>.
            </p>
          </div>
        </section>

        {/* ── ACCORDION ── */}
        <section className="mx-auto max-w-3xl px-6 pb-12">
          <div className="flex flex-col gap-3">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] open:border-white/[0.14] transition-colors"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-base font-bold text-white">{item.q}</span>
                  <span className="flex-shrink-0 text-[#D4A843] text-lg leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6 -mt-1 text-sm leading-relaxed text-white/50">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8 md:p-10">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Still have a question?</div>
                <h3 className="font-display text-xl font-bold text-white">We&apos;re happy to help</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  Ask us anything about the platform, access, or how it fits your workflow.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
                <Link href="/pricing"
                  className="rounded-xl bg-[#D4A843] px-7 py-3.5 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                  Request access →
                </Link>
                <Link href="/contact"
                  className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                  Contact
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-8 text-xs text-white/30 text-center leading-relaxed max-w-2xl mx-auto">
            XTL is a software platform you operate — not financial advice, and not a managed account. Trading involves
            risk; past outcomes do not indicate future performance. Use defined risk and appropriate position sizing.{" "}
            <Link href="/risk-disclosure" className="underline underline-offset-2 hover:text-white/60">
              Risk disclosure
            </Link>.
          </p>
        </section>
      </SiteLayout>
    </>
  );
}

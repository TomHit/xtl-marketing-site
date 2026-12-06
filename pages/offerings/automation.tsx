import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../../components/SiteLayout";

const PILLARS = [
  { t: "Entry execution", d: "When conditions match, the platform can execute entries according to your configured strategy rules." },
  { t: "Trade management", d: "SL / TP placement, trailing logic, and exit rules are handled continuously." },
  { t: "Monitoring & tracking", d: "See what happened, why it happened, and how performance evolves over time." },
];

export default function OfferingAutomation() {
  return (
    <>
      <Head>
        <title>Automation — XauTrendLab</title>
        <meta
          name="description"
          content="Automation in XTL: hands-free execution with entries, SL/TP, trailing management, and monitoring — while control stays with you. A software platform, not financial advice."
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
            <Link href="/offerings" className="font-mono text-[11px] text-white/35 hover:text-white/70 tracking-widest uppercase transition-colors">
              ← All offerings
            </Link>
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mt-5 mb-4">Automation · Hands-free</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Hands-free, but <span className="text-[#D4A843]">not hands-off.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              Automation is for users who want end-to-end execution once their rules and guardrails are set. The
              platform executes and manages trades to your configuration — reducing manual workload, not your control.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/pricing"
                className="rounded-xl bg-[#D4A843] px-7 py-3.5 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                Request access →
              </Link>
              <Link href="/login?next=preview"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                View live preview
              </Link>
            </div>
          </div>
        </section>

        {/* ── WHAT HANDS-FREE MEANS ── */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">What &ldquo;hands-free&rdquo; means</div>
              <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white mb-5">
                End-to-end execution, to your rules
              </h2>
              <p className="text-white/40 leading-relaxed">
                Once your strategy and guardrails are configured, XTL can run the whole cycle — entry, management,
                and exit — and keep a record of every decision.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PILLARS.map((x) => (
                <div key={x.t} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7 hover:border-white/[0.12] transition-colors">
                  <div className="font-display text-base font-bold text-white mb-2">{x.t}</div>
                  <p className="text-sm leading-relaxed text-white/50">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTROL + BEST FOR ── */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8">
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Control stays with you</div>
                <h3 className="font-display text-lg font-bold text-white">Automated doesn&apos;t mean uncontrolled</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  You define the risk rails and execution preferences, and you can pause, change settings, or stop
                  execution at any time.
                </p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {[
                    "Limits and filters prevent unwanted trades",
                    "SL / TP and trailing behaviour follow your rules",
                    "The agent runs in your own environment (machine / VPS)",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-white/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843] flex-shrink-0 mt-1.5" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8">
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Best for</div>
                <h3 className="font-display text-lg font-bold text-white">Who it suits</h3>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {[
                    "Traders who want minimal manual effort",
                    "Users who've already validated a strategy via Signals or MyBots",
                    "Execution that needs consistency and less emotion",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-white/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843] flex-shrink-0 mt-1.5" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── NEXT / CTA ── */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/pricing"
                className="rounded-xl bg-[#D4A843] px-7 py-3.5 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                Request access →
              </Link>
              <Link href="/offerings/signals"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                Compare: Signals →
              </Link>
              <Link href="/product"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                Product overview →
              </Link>
            </div>
            <p className="mt-8 text-xs text-white/30 leading-relaxed max-w-2xl">
              XTL is a software platform you operate — not financial advice, and not a managed account. Automated
              strategies can amplify losses during volatility or technical failure; use conservative risk settings and
              monitor execution.{" "}
              <Link href="/risk-disclosure" className="underline underline-offset-2 hover:text-white/60">
                Risk disclosure
              </Link>.
            </p>
          </div>
        </section>

      </SiteLayout>
    </>
  );
}

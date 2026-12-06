import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../components/SiteLayout";

const PROBLEMS = [
  {
    p: "Entering too early",
    s: "Confirmation-based entries. XTL waits for a fully closed candle that confirms the setup — no wicks, no forming candles, no guessing.",
  },
  {
    p: "Moving the stop mid-trade",
    s: "Stop-loss and target are frozen the moment an entry is confirmed, so a trade is judged by the plan you started with — not by nerves.",
  },
  {
    p: "Chasing and overtrading",
    s: "Most setups are rejected before they ever become signals, and alerts fire only on real events — so there's signal, not noise.",
  },
  {
    p: "Black-box tools you can't trust",
    s: "Every signal carries a plain-language reason, and every decision is logged. You always know what the platform did and why.",
  },
];

const VALUES = [
  { t: "Deterministic by design", d: "Opportunities resolve cleanly as HIT, SL_HIT, or EXPIRED. No moving goalposts, no manual overrides." },
  { t: "Transparency over hype", d: "We show the logic, not a win-rate banner. If we can't prove it, we don't claim it." },
  { t: "Your control, your machine", d: "Execution runs locally under your risk limits. Your credentials and strategy never leave your environment." },
  { t: "Risk as a first-class concern", d: "We're a software platform, not a promise. Risk is built into how the product works — and how we talk about it." },
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About — XauTrendLab</title>
        <meta
          name="description"
          content="XauTrendLab is a Germany-based, engineering-led company building a confirmation-based trading platform for Gold and the major forex pairs. We solve the discipline problem that costs traders money — not the information problem. A software platform, not financial advice."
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
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">About</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              We build trading<br />software that <span className="text-[#D4A843]">waits.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              XauTrendLab is a Germany-based, engineering-led company. We come from software and the markets, and we
              build trading infrastructure the way good engineers build anything — deterministic behaviour,
              transparency over hype, and risk treated as a first-class concern, not a disclaimer.
            </p>
          </div>
        </section>

        {/* ── THE PROBLEM ── */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">The problem we solve</div>
              <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white mb-5">
                Most traders don&apos;t lose for lack of information.
              </h2>
              <p className="text-white/40 leading-relaxed">
                They lose in the moments between the information and the trade: entering too early, chasing a move,
                widening a stop, overtrading through noise, and leaning on tools that never explain themselves. We
                built XTL to close that gap — a platform that enforces the discipline that&apos;s hard to hold by hand.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {PROBLEMS.map((x) => (
                <div key={x.p} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7">
                  <div className="font-mono text-[11px] text-white/30 tracking-widest uppercase mb-2">Problem</div>
                  <div className="font-display text-lg font-bold text-white mb-4">{x.p}</div>
                  <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-2">How XTL answers it</div>
                  <p className="text-sm leading-relaxed text-white/50">{x.s}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHAT WE BUILT ── */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">What we built</div>
                <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white mb-6">
                  A platform with a structured lifecycle
                </h2>
                <p className="text-white/40 leading-relaxed mb-6">
                  Every opportunity follows the same path — Setup → Confirmation → Active → Outcome. A setup is only
                  context; an actionable entry comes after confirmation; risk is frozen at entry; and the outcome
                  resolves by clear rules. The same confirmation-based engine powers everything from discretionary
                  signals to rule-based bots to full automation.
                </p>
                <Link href="/product"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4A843] px-7 py-3.5 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                  See how it works →
                </Link>
              </div>

              <div className="grid gap-4">
                {VALUES.map((v) => (
                  <div key={v.t} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6">
                    <div className="font-display text-base font-bold text-white mb-2">{v.t}</div>
                    <p className="text-sm leading-relaxed text-white/50">{v.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── WHO WE ARE ── */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Who we are</div>
            <p className="font-display text-2xl md:text-3xl font-bold text-white leading-snug mb-6">
              A Germany-based team of engineers and traders, building the trading tool we wished we&apos;d had.
            </p>
            <p className="text-white/40 leading-relaxed">
              We don&apos;t promise overnight results, and we won&apos;t pretend to. What we offer is a disciplined,
              transparent platform that does the waiting for you and shows its work — so you can judge it on evidence,
              not marketing.
            </p>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Work with us</div>
            <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white mb-6">
              See it for yourself.
            </h2>
            <p className="text-lg text-white/40 leading-relaxed mb-10">
              Request access and start in paper mode, or talk to us about embedding XTL in your platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact"
                className="rounded-xl bg-[#D4A843] px-8 py-4 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                Request access →
              </Link>
              <Link href="/partners"
                className="rounded-xl border border-white/[0.12] px-8 py-4 text-sm font-medium text-white/50 hover:text-white hover:border-white/25 transition-all">
                For brokers &amp; prop firms
              </Link>
            </div>
            <p className="text-xs text-white/25 mt-8 leading-relaxed">
              XTL is a software platform you operate — not financial advice, and not a managed account. Trading
              carries substantial risk.{" "}
              <Link href="/risk-disclosure" className="underline underline-offset-2 hover:text-white/50">
                Risk disclosure
              </Link>.
            </p>
          </div>
        </section>

      </SiteLayout>
    </>
  );
}

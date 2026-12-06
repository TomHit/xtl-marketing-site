import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../../components/SiteLayout";

const PILLARS = [
  { t: "Your rules", d: "Choose strategy settings and constraints so execution matches your style." },
  { t: "Local agent execution", d: "Execution runs in your own environment. You can pause or stop anytime." },
  { t: "Repeatability", d: "Once configured, bots follow the same process consistently — reducing emotional bias." },
];

const STEPS: [string, string][] = [
  ["Choose strategy", "Select what you want the bot to trade, and how."],
  ["Set risk rails", "Define SL / TP, trailing behaviour, filters, and limits."],
  ["Run installer / agent", "Start bot execution on your machine or VPS."],
  ["Monitor & refine", "Review performance and iterate on settings."],
];

export default function OfferingMyBots() {
  return (
    <>
      <Head>
        <title>MyBots — XauTrendLab</title>
        <meta
          name="description"
          content="MyBots: user-configured strategies executed by a local installer/agent on your own machine or VPS. Automation with control. A software platform, not financial advice."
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
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mt-5 mb-4">MyBots · Rule-based</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Automation, with <span className="text-[#D4A843]">control.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              Define how you want to trade — strategy rules, risk limits, and management preferences — then execute
              with the XTL installer / agent running on your own machine or VPS.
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

        {/* ── WHAT ARE MYBOTS ── */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">What are MyBots?</div>
              <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white mb-5">
                Your strategy, run consistently
              </h2>
              <p className="text-white/40 leading-relaxed">
                MyBots lets you set the rules — then runs them for you via the XTL installer / agent, so the same
                process is followed every time, without the emotional drift of trading by hand.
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

        {/* ── HOW IT WORKS ── */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">How it works</div>
            <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white mb-10">
              Four steps to a running bot
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 rounded-2xl border border-white/[0.07] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
              {STEPS.map(([t, d], i) => (
                <div key={t} className="bg-white/[0.03] p-8">
                  <div className="font-display text-5xl font-black text-white/[0.06] leading-none mb-5">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="font-display text-lg font-bold text-white mb-2.5">{t}</div>
                  <p className="text-sm leading-relaxed text-white/50">{d}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-white/40">
              Installer downloads are available inside the app after login.
            </p>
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
              <Link href="/offerings/automation"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                Next: Automation →
              </Link>
              <Link href="/product#security"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                Security &amp; execution →
              </Link>
            </div>
            <p className="mt-8 text-xs text-white/30 leading-relaxed max-w-2xl">
              XTL is a software platform you operate — not financial advice, and not a managed account. Automated
              strategies can amplify losses; use conservative risk settings and monitor execution.{" "}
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

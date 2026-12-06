import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../../components/SiteLayout";

const PILLARS = [
  { t: "Direction & context", d: "A clear directional view with the context behind it, so you understand the setup — not just a buy/sell label." },
  { t: "Execution guidance", d: "Suggested entry logic and trade-management framing, not blind buy/sell spam." },
  { t: "Risk-first by design", d: "Signals are built to be used with risk controls. You stay in charge of sizing and stops." },
];

export default function OfferingSignals() {
  return (
    <>
      <Head>
        <title>Signals — XauTrendLab</title>
        <meta
          name="description"
          content="Signals in XTL: structured trade ideas with clear direction and context, built for discretionary traders who make the final call. A software platform, not financial advice."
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
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mt-5 mb-4">Signals · Discretionary</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Guidance — you make<br />the <span className="text-[#D4A843]">call.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              Signals are for traders who want structured trade ideas but prefer to place the trades themselves. XTL
              gives you a clean, confirmation-based view so you can act with context, not noise.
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

        {/* ── WHAT YOU GET ── */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">What you get</div>
              <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white mb-5">
                Structure, so you can execute with confidence
              </h2>
              <p className="text-white/40 leading-relaxed">
                Signals suit traders who want guidance but keep the final decision. XTL presents a clean, structured
                view of each opportunity so you know what you&apos;re acting on.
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

        {/* ── WHO / HOW ── */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8">
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Who Signals are for</div>
                <ul className="mt-2 flex flex-col gap-2.5">
                  {[
                    "Traders who want guidance but prefer manual execution",
                    "Traders still building confidence in automation",
                    "Users who want to learn setups and confirm with their own analysis",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-white/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843] flex-shrink-0 mt-1.5" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8">
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Best way to use Signals</div>
                <ul className="mt-2 flex flex-col gap-2.5">
                  {[
                    "Treat them as a shortlist, not a guaranteed outcome",
                    "Apply your own risk rules (SL / TP / position size)",
                    "Track results and move toward MyBots when you want repeatability",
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
              <Link href="/offerings/mybots"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                Next: MyBots →
              </Link>
              <Link href="/product"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                Product overview →
              </Link>
            </div>
            <p className="mt-8 text-xs text-white/30 leading-relaxed max-w-2xl">
              XTL is a software platform you operate — not financial advice, and not a managed account. Signals are a
              shortlist, not a guaranteed outcome; trading carries substantial risk.{" "}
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

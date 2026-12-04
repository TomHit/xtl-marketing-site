import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../components/SiteLayout";

// ─── Model card ─────────────────────────────────────────────────────────────
function ModelCard({ title, desc, points }: { title: string; desc: string; points: string[] }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7">
      <div className="font-display text-lg font-bold text-white mb-2.5">{title}</div>
      <p className="text-sm text-white/50 leading-relaxed mb-5">{desc}</p>
      <div className="flex flex-col gap-2.5">
        {points.map((p) => (
          <div key={p} className="flex items-start gap-3 text-sm text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843] flex-shrink-0 mt-1.5" />
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <>
      <Head>
        <title>Partners — XauTrendLab for brokers &amp; prop firms</title>
        <meta
          name="description"
          content="Offer XauTrendLab's confirmation-based signals and analytics inside your broker or prop-firm platform — white-label or via API, across MT5, cTrader and TradingView. A platform you embed, not financial advice."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>

        {/* HERO */}
        <section className="mx-auto max-w-7xl px-6 pt-20 pb-16">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">
              For brokers &amp; prop firms
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Put XTL inside<br />your platform.
            </h1>
            <p className="text-lg text-white/50 leading-relaxed mb-8">
              Give your traders confirmation-based signals and analytics without building them in house.
              We provide the engine; you keep the client relationship and your brand. Integrates across
              MT5, cTrader and TradingView.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact"
                className="rounded-xl bg-[#D4A843] px-7 py-3.5 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                Book a partnership call →
              </Link>
              <Link href="/product"
                className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                See the product
              </Link>
            </div>
          </div>
        </section>

        {/* INTEGRATION MODELS */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">Integration models</div>
            <h2 className="font-display text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
              Three ways to<br />ship it.
            </h2>
            <p className="text-lg text-white/40 max-w-xl mb-14 leading-relaxed">
              Pick the level of integration that fits your platform. All three run on the same engine.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <ModelCard
                title="White-label"
                desc="Your brand, our engine. XTL runs under your name inside your platform."
                points={["Your branding and domain", "Hosted and maintained by us", "Fastest path to launch"]}
              />
              <ModelCard
                title="API access"
                desc="Pull signals and analytics programmatically into your own front end."
                points={["REST / streaming signal feed", "Per-symbol state and reasons", "You control the UI"]}
              />
              <ModelCard
                title="Embedded widgets"
                desc="Drop ready-made components into your existing trader dashboard."
                points={["Signal + reason panels", "Works with MT5, cTrader, TradingView", "Minimal build on your side"]}
              />
            </div>
          </div>
        </section>

        {/* WHY INTEGRATE */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">Why integrate</div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
                  Keep traders<br />engaged.
                </h2>
                <p className="text-base text-white/40 leading-relaxed">
                  Engaged traders stay active and stay longer. Research and signal tools are an increasingly
                  standard part of a broker or prop-firm offering — and building them in house is slow and
                  expensive. XTL gives you that layer without the build.
                </p>
              </div>
              <ul className="flex flex-col gap-4">
                {[
                  "Boost engagement and retention with in-platform research",
                  "Differentiate against brokers offering bare charts",
                  "Launch in weeks, not quarters — no in-house build",
                  "Transparent, reason-backed signals your support team can explain",
                  "Scales across your whole book of traders",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/50">
                    <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* WHO IT'S FOR */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">Who it&apos;s for</div>
            <h2 className="font-display text-4xl md:text-5xl font-black text-white tracking-tight mb-14">
              Built for the sell side.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { t: "Brokers", d: "Forex and CFD brokers who want research and signals inside their trading platform." },
                { t: "Prop firms", d: "Evaluation and funded-account firms looking to add value for their traders." },
                { t: "Trading venues", d: "Platforms and communities that want an embedded signal layer under their brand." },
              ].map((x) => (
                <div key={x.t} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7">
                  <div className="font-display text-lg font-bold text-white mb-2.5">{x.t}</div>
                  <p className="text-sm text-white/50 leading-relaxed">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">How a partnership works</div>
            <h2 className="font-display text-4xl md:text-5xl font-black text-white tracking-tight mb-14">
              From call to live.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 rounded-2xl border border-white/[0.07] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
              {[
                { n: "01", t: "Scope", d: "We map your platform, trader base, and which integration model fits." },
                { n: "02", t: "Pilot", d: "A limited rollout on a segment of your traders to prove engagement." },
                { n: "03", t: "Integrate", d: "White-label, API, or widgets wired into your platform and branding." },
                { n: "04", t: "Launch", d: "Go live across your book, with ongoing support and updates from us." },
              ].map((s) => (
                <div key={s.n} className="bg-white/[0.03] p-8">
                  <div className="font-display text-5xl font-black text-white/[0.06] leading-none mb-5">{s.n}</div>
                  <div className="font-display text-lg font-bold text-white mb-2.5">{s.t}</div>
                  <p className="text-sm text-white/50 leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Let&apos;s talk</div>
            <h2 className="font-display text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
              Add XTL to your<br />platform.
            </h2>
            <p className="text-lg text-white/40 leading-relaxed mb-10">
              Tell us about your platform and trader base, and we&apos;ll put together an integration and pricing
              proposal that fits.
            </p>
            <Link href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4A843] px-8 py-4 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
              Book a partnership call →
            </Link>
            <p className="text-xs text-white/25 mt-8 leading-relaxed max-w-lg mx-auto">
              XTL is a software platform you integrate — not a broker, money manager, or financial adviser, and
              nothing here is financial advice. Trading carries substantial risk.
            </p>
          </div>
        </section>

      </SiteLayout>
    </>
  );
}

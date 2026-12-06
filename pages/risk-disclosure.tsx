import Head from "next/head";
import SiteLayout from "../components/SiteLayout";

const SECTIONS = [
  {
    t: "No investment advice",
    d: "XauTrendLab does not provide investment, legal, or financial advice. All information presented by the platform is for informational and analytical purposes only. Users are solely responsible for their own trading decisions.",
  },
  {
    t: "No performance guarantees",
    d: "Past outcomes, signal histories, or illustrative examples do not guarantee future results. Market conditions vary, and losses may exceed expectations — including in structured or automated strategies.",
  },
  {
    t: "Defined risk does not eliminate loss",
    d: "While XauTrendLab provides stop-loss and target levels for actionable opportunities, these levels do not ensure execution at the specified prices. Slippage, liquidity constraints, and market gaps may result in losses beyond defined levels.",
  },
  {
    t: "User-controlled execution",
    d: "XauTrendLab does not custody funds and does not place trades without explicit user authorization. Execution occurs locally, under user-defined rules and broker conditions.",
  },
  {
    t: "Automation carries additional risk",
    d: "Automated or semi-automated strategies may amplify losses during periods of volatility, technical failure, or unexpected market behaviour. Users should monitor automated systems and use conservative risk settings.",
  },
  {
    t: "Suitability and experience",
    d: "XauTrendLab is intended for users who understand trading risks and can make independent decisions. The platform may not be suitable for everyone, particularly those with a low risk tolerance.",
  },
];

export default function RiskDisclosurePage() {
  return (
    <>
      <Head>
        <title>Risk Disclosure — XauTrendLab</title>
        <meta
          name="description"
          content="XauTrendLab risk and responsibility notice. Trading involves risk and may result in losses. XTL is a software platform — not financial advice, and not a performance guarantee."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>
        <section className="mx-auto max-w-3xl px-6 pt-20 pb-16">

          {/* Heading */}
          <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Risk disclosure</div>
          <h1 className="font-display text-3xl md:text-5xl font-black leading-[1.08] tracking-tight text-white mb-6">
            Important risk and responsibility notice
          </h1>
          <p className="text-lg text-white/50 leading-relaxed">
            Trading financial instruments involves risk and may result in losses. XauTrendLab is a software platform
            that provides structured information and automation — it does not eliminate risk or guarantee outcomes.
          </p>

          {/* Sections */}
          <div className="mt-12 flex flex-col gap-10">
            {SECTIONS.map((s) => (
              <div key={s.t}>
                <h2 className="font-display text-lg font-bold text-white">{s.t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{s.d}</p>
              </div>
            ))}
          </div>

          {/* Acknowledgment */}
          <div className="mt-12 rounded-2xl border border-[#D4A843]/20 bg-[#D4A843]/[0.04] p-6 text-sm leading-relaxed text-white/60">
            By using XauTrendLab, you acknowledge that you have read and understood this risk disclosure and accept
            full responsibility for your trading decisions and outcomes.
          </div>

        </section>
      </SiteLayout>
    </>
  );
}

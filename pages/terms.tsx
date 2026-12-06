import Head from "next/head";
import SiteLayout from "../components/SiteLayout";

const SECTIONS = [
  {
    t: "Acceptance of terms",
    d: "These Terms of Service govern access to and use of XauTrendLab (“the Platform”). By accessing or using the Platform, you agree to these terms.",
  },
  {
    t: "What the Platform is",
    d: "XauTrendLab provides informational and analytical software for trading. It does not provide investment advice, brokerage services, or discretionary trade execution.",
  },
  {
    t: "Your responsibility",
    d: "Users are solely responsible for their own trading decisions, execution, and risk management. Trading involves risk and may result in losses.",
  },
  {
    t: "Access and availability",
    d: "Access to the Platform may be modified, suspended, or revoked at any time to protect system integrity or ensure compliance.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>Terms of Service — XauTrendLab</title>
        <meta
          name="description"
          content="XauTrendLab Terms of Service. XTL is informational and analytical software for trading — not investment advice, brokerage, or discretionary execution. Users are responsible for their own decisions."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>
        <section className="mx-auto max-w-3xl px-6 pt-20 pb-16">

          <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Terms</div>
          <h1 className="font-display text-3xl md:text-5xl font-black leading-[1.08] tracking-tight text-white mb-6">
            Terms of Service
          </h1>
          <p className="text-lg text-white/50 leading-relaxed">
            The terms that govern your use of XauTrendLab.
          </p>

          <div className="mt-12 flex flex-col gap-10">
            {SECTIONS.map((s) => (
              <div key={s.t}>
                <h2 className="font-display text-lg font-bold text-white">{s.t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{s.d}</p>
              </div>
            ))}

            <div>
              <h2 className="font-display text-lg font-bold text-white">Questions</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/50">
                For any questions about these terms, contact{" "}
                <a href="mailto:support@xautrendlab.com" className="text-[#D4A843] hover:text-[#E8C050] transition-colors">
                  support@xautrendlab.com
                </a>.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 text-xs leading-relaxed text-white/40">
            These terms may be updated periodically. Continued use of the Platform constitutes acceptance of the
            latest version.
          </div>

        </section>
      </SiteLayout>
    </>
  );
}

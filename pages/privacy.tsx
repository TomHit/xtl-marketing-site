import Head from "next/head";
import SiteLayout from "../components/SiteLayout";

const SECTIONS = [
  {
    t: "Data minimisation",
    d: "XauTrendLab respects user privacy and is designed to minimise unnecessary data collection — we aim to collect only what the platform genuinely needs to operate.",
  },
  {
    t: "What we collect",
    d: "The platform may collect basic technical information required for authentication, access control, and operational monitoring.",
  },
  {
    t: "Your trading data stays yours",
    d: "Trading data, strategies, and execution details remain under your control. XauTrendLab does not custody funds or broker accounts.",
  },
  {
    t: "Sharing",
    d: "User data is not sold to third parties. Limited sharing may occur only where required for platform functionality or legal compliance.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Head>
        <title>Privacy Policy — XauTrendLab</title>
        <meta
          name="description"
          content="XauTrendLab privacy policy. We minimise data collection; your trading data and credentials stay under your control, and we do not sell user data."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>
        <section className="mx-auto max-w-3xl px-6 pt-20 pb-16">

          <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Privacy</div>
          <h1 className="font-display text-3xl md:text-5xl font-black leading-[1.08] tracking-tight text-white mb-6">
            Privacy Policy
          </h1>
          <p className="text-lg text-white/50 leading-relaxed">
            How XauTrendLab handles your information — kept short and plain on purpose.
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
                For any privacy questions or data requests, contact{" "}
                <a href="mailto:support@xautrendlab.com" className="text-[#D4A843] hover:text-[#E8C050] transition-colors">
                  support@xautrendlab.com
                </a>.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 text-xs leading-relaxed text-white/40">
            This policy may be updated periodically to reflect operational or regulatory changes.
          </div>

        </section>
      </SiteLayout>
    </>
  );
}

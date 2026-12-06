import Head from "next/head";
import SiteLayout from "../components/SiteLayout";

const SECTIONS = [
  {
    t: "What we use",
    d: "XauTrendLab uses limited cookies and local-storage mechanisms to support authentication, session continuity, and basic analytics.",
  },
  {
    t: "What we don't do",
    d: "Cookies are not used for advertising or third-party tracking. Disabling cookies may affect certain platform features.",
  },
];

export default function CookiesPage() {
  return (
    <>
      <Head>
        <title>Cookies — XauTrendLab</title>
        <meta
          name="description"
          content="How XauTrendLab uses cookies: limited cookies and local storage for authentication, sessions, and basic analytics. No advertising or third-party tracking."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>
        <section className="mx-auto max-w-3xl px-6 pt-20 pb-16">

          <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Cookies</div>
          <h1 className="font-display text-3xl md:text-5xl font-black leading-[1.08] tracking-tight text-white mb-6">
            Cookie Policy
          </h1>
          <p className="text-lg text-white/50 leading-relaxed">
            How and why XauTrendLab uses cookies.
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
                For any questions about cookies or your data, contact{" "}
                <a href="mailto:support@xautrendlab.com" className="text-[#D4A843] hover:text-[#E8C050] transition-colors">
                  support@xautrendlab.com
                </a>.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 text-xs leading-relaxed text-white/40">
            By continuing to use the Platform, you consent to the use of cookies as described above.
          </div>

        </section>
      </SiteLayout>
    </>
  );
}

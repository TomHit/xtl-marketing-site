import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../components/SiteLayout";

const EMAIL = "support@xautrendlab.com";

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact — XauTrendLab</title>
        <meta
          name="description"
          content="Get in touch with XauTrendLab — request access as a trader, or talk to us about a broker / prop-firm partnership. A software platform, not financial advice."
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
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Contact</div>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Let&apos;s <span className="text-[#D4A843]">talk.</span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              Whether you&apos;re a trader after early access or a broker or prop firm exploring a partnership, here&apos;s
              the quickest way to reach the right place.
            </p>
          </div>
        </section>

        {/* ── TWO PATHS ── */}
        <section className="mx-auto max-w-7xl px-6 pb-12">
          <div className="grid gap-6 md:grid-cols-2">

            {/* Traders */}
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8 flex flex-col">
              <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Traders</div>
              <div className="font-display text-xl font-bold text-white mb-3">Request early access</div>
              <p className="text-sm text-white/50 leading-relaxed flex-1">
                Pick the tier that fits how you trade and request access. You can start in paper mode and connect a
                live account only when you&apos;re ready.
              </p>
              <Link href="/pricing"
                className="mt-6 rounded-xl bg-[#D4A843] px-6 py-3 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                Request access →
              </Link>
            </div>

            {/* Partners */}
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8 flex flex-col">
              <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Brokers &amp; prop firms</div>
              <div className="font-display text-xl font-bold text-white mb-3">Explore a partnership</div>
              <p className="text-sm text-white/50 leading-relaxed flex-1">
                Embed XTL&apos;s signals and analytics in your platform — white-label or via API. Tell us about your
                platform and trader base and we&apos;ll put together a proposal.
              </p>
              <Link href="/partners"
                className="mt-6 rounded-xl border border-white/[0.12] px-6 py-3 text-center text-sm font-medium text-white/70 hover:border-white/25 hover:text-white transition-all font-display">
                See partnerships →
              </Link>
            </div>
          </div>

          {/* ── DIRECT EMAIL ── */}
          <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8 text-center">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-3">Or email us directly</div>
            <a href={`mailto:${EMAIL}`}
              className="font-display text-2xl md:text-3xl font-black text-white hover:text-[#D4A843] transition-colors">
              {EMAIL}
            </a>
            <p className="mt-3 text-sm text-white/40">
              For onboarding help, access questions, or partnership enquiries.
            </p>
          </div>

          {/* ── EXISTING USERS ── */}
          <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-display text-sm font-bold text-white">Already have an access code?</div>
              <div className="mt-0.5 text-xs text-white/40">Log in directly to the live preview.</div>
            </div>
            <Link href="/login?next=preview"
              className="rounded-xl border border-white/[0.12] px-6 py-3 text-center text-sm font-medium text-white/70 hover:border-white/25 hover:text-white transition-all whitespace-nowrap">
              Enter access code →
            </Link>
          </div>

          {/* ── DISCLAIMER ── */}
          <p className="mt-8 text-xs text-white/30 text-center leading-relaxed max-w-2xl mx-auto">
            XTL is a software platform you operate — not financial advice, and not a managed account. Trading Gold and
            forex carries substantial risk.{" "}
            <Link href="/risk-disclosure" className="underline underline-offset-2 hover:text-white/60">
              Risk disclosure
            </Link>.
          </p>
        </section>
      </SiteLayout>
    </>
  );
}

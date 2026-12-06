import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import SiteLayout from "../components/SiteLayout";

// App origin (prod / staging safe)
const APP_ORIGIN = (
  process.env.NEXT_PUBLIC_APP_ORIGIN ||
  "https://app.xautrendlab.com"
).trim();

// IMPORTANT:
// This is a lightweight gate for marketing -> app.
// It prevents casual users from hitting the app URL.
// Real authentication stays inside app.xautrendlab.com.

export default function LoginGatePage() {
  const [code, setCode] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    const c = (code || "").trim();

    if (!c) {
      setErr("Please enter your access code.");
      return;
    }

    try {
      const res = await fetch("/api/access/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: c }),
      });

      const j = await res.json();
      if (!j.ok) {
        setErr(j.error || "Invalid access code.");
        return;
      }

      if (!j.token) {
        setErr("Preview token missing. Please try again.");
        return;
      }

      setOk(true);
      window.location.href =
        `https://api.xautrendlab.com/preview/consume?token=${encodeURIComponent(j.token)}`;
    } catch {
      setErr("Unable to verify code. Please try again.");
    }
  }

  return (
    <>
      <Head>
        <title>Login — XauTrendLab</title>
        <meta
          name="description"
          content="Enter your private access code to proceed to the XauTrendLab app."
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
        `}</style>
      </Head>

      <SiteLayout>
        <section className="mx-auto max-w-xl px-6 pt-20 pb-16">

          {/* Heading */}
          <div className="mb-8">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">Login</div>
            <h1 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white mb-3">
              Enter your access code
            </h1>
            <p className="text-white/50 leading-relaxed">
              Your private access code takes you through to the XTL app.
            </p>
          </div>

          {/* Form card */}
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8">
            <form onSubmit={submit}>
              <label className="font-display text-sm font-semibold text-white/90">
                Access code
              </label>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter code"
                className="mt-2 w-full rounded-xl border border-white/[0.12] bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#D4A843]/50 transition-colors"
                autoComplete="off"
              />

              {err ? (
                <div className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {err}
                </div>
              ) : null}

              {ok ? (
                <div className="mt-3 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                  Code verified. Redirecting to the app…
                </div>
              ) : null}

              <button
                type="submit"
                className="mt-5 w-full rounded-xl bg-[#D4A843] px-5 py-3 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display"
              >
                Continue to app
              </button>

              <div className="mt-5 text-xs text-white/40">
                Don&apos;t have a code?{" "}
                <Link href="/pricing" className="text-[#D4A843] hover:text-[#E8C050] transition-colors">
                  Request access →
                </Link>
              </div>
            </form>
          </div>

          {/* Why this gate */}
          <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6">
            <div className="font-display text-sm font-bold text-white">Why this gate?</div>
            <p className="mt-2 text-sm leading-relaxed text-white/50">
              We keep app access private to reduce unnecessary traffic and protect the platform. After approval,
              you&apos;re issued a private access code to log in.
            </p>
          </div>
        </section>
      </SiteLayout>
    </>
  );
}

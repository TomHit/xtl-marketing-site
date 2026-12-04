import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef } from "react";
import SiteLayout from "../components/SiteLayout";

/* ─────────────────────────────────────────────────────────────────────────────
   VERIFIED TRACK RECORD
   Do NOT display performance numbers that aren't independently verifiable.
   Publish a public Myfxbook / FXBlue account, set verified = true, paste its
   URL, and fill the figures FROM that account. Until then the site shows an
   honest "verification pending" state instead of hardcoded stats — this is the
   single biggest thing that makes the site read as credible and human.
   ──────────────────────────────────────────────────────────────────────────── */
const TRACK_RECORD = {
  verified: false,
  verifiedUrl: "", // e.g. "https://www.myfxbook.com/members/xautrendlab/..."
  winRate: null as string | null,     // e.g. "61%"
  riskReward: null as string | null,  // e.g. "1:1.9"
  maxDrawdown: null as string | null, // e.g. "7.4%"
  pairs: "6",
};

/* ─────────────────────────────────────────────────────────────────────────────
   REAL TESTIMONIALS ONLY
   Add entries ONLY from real users who have given permission to be quoted.
   Invented quotes are both a trust-killer and a regulatory risk. Leave this
   empty and the section shows an honest placeholder instead of fake reviews.
   ──────────────────────────────────────────────────────────────────────────── */
const TESTIMONIALS: { quote: string; name: string; role: string; initials: string }[] = [];

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div style={{
        width: "32px", height: "32px",
        background: "#D4A843",
        borderRadius: "6px",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 800, fontSize: "14px", color: "#000",
        letterSpacing: "-0.02em",
      }}>X</div>
      <span style={{
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 700, fontSize: "16px",
        color: "#fff", letterSpacing: "0.08em",
      }}>TRENDLAB</span>
    </div>
  );
}

// ─── Ticker ───────────────────────────────────────────────────────────────────
// NOTE: static sample quotes. Wire to a live price feed, or the fixed numbers
// read as fake. If you can't make it live yet, consider removing the ticker.
const TICKERS = [
  { sym: "XAUUSD", price: "2,347.80", change: "+0.84%", up: true },
  { sym: "EURUSD", price: "1.08432",  change: "+0.21%", up: true },
  { sym: "GBPUSD", price: "1.26548",  change: "-0.12%", up: false },
  { sym: "USDJPY", price: "149.823",  change: "-0.33%", up: false },
  { sym: "USDCAD", price: "1.35672",  change: "+0.08%", up: true },
  { sym: "USDCHF", price: "0.89234",  change: "-0.15%", up: false },
];

function TickerBar() {
  const items = [...TICKERS, ...TICKERS];
  return (
    <div className="overflow-hidden border-b border-white/[0.06] bg-white/[0.02] py-2">
      <div className="flex animate-ticker gap-12 w-max">
        {items.map((t, i) => (
          <div key={i} className="flex items-center gap-2.5 whitespace-nowrap font-mono text-xs">
            <span className={`h-1.5 w-1.5 rounded-full ${t.up ? "bg-emerald-400" : "bg-red-400"}`} />
            <span className="text-white/50 font-medium">{t.sym}</span>
            <span className="text-white/80">{t.price}</span>
            <span className={t.up ? "text-emerald-400" : "text-red-400"}>{t.change}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Hero Chart (illustrative) ─────────────────────────────────────────────────
function HeroChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const data = [
      2291,2285,2279,2284,2290,2296,2288,2282,2278,2281,
      2285,2292,2298,2302,2308,2312,2309,2315,2318,2322,
      2319,2315,2318,2321,2325,2330,2328,2332,2336,2340
    ];

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width  = W * window.devicePixelRatio;
    canvas.height = H * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const min = Math.min(...data) - 10;
    const max = Math.max(...data) + 10;
    const xStep = W / (data.length - 1);

    const toY = (v: number) => H - ((v - min) / (max - min)) * H * 0.85 - H * 0.05;
    const toX = (i: number) => i * xStep;

    const zoneTop = toY(2322);
    const zoneBot = toY(2318);
    ctx.fillStyle = "rgba(212,168,67,0.08)";
    ctx.fillRect(0, zoneTop, W, zoneBot - zoneTop);

    ctx.strokeStyle = "rgba(212,168,67,0.3)";
    ctx.lineWidth   = 0.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(0, zoneTop); ctx.lineTo(W, zoneTop); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, zoneBot); ctx.lineTo(W, zoneBot); ctx.stroke();
    ctx.setLineDash([]);

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "rgba(212,168,67,0.18)");
    grad.addColorStop(1, "rgba(212,168,67,0)");
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(data[0]));
    for (let i = 1; i < data.length; i++) {
      const cp1x = toX(i - 0.5); const cp1y = toY(data[i - 1]);
      const cp2x = toX(i - 0.5); const cp2y = toY(data[i]);
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, toX(i), toY(data[i]));
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(toX(0), toY(data[0]));
    for (let i = 1; i < data.length; i++) {
      const cp1x = toX(i - 0.5); const cp1y = toY(data[i - 1]);
      const cp2x = toX(i - 0.5); const cp2y = toY(data[i]);
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, toX(i), toY(data[i]));
    }
    ctx.strokeStyle = "#D4A843";
    ctx.lineWidth   = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(toX(data.length - 1), toY(data[data.length - 1]), 3, 0, Math.PI * 2);
    ctx.fillStyle = "#D4A843";
    ctx.fill();
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

// ─── Step ─────────────────────────────────────────────────────────────────────
function Step({ num, title, desc, tag }: { num: string; title: string; desc: string; tag: string }) {
  return (
    <div className="bg-white/[0.03] p-8 border-r border-white/[0.06] last:border-r-0">
      <div className="font-display text-6xl font-black text-white/[0.06] leading-none mb-5">{num}</div>
      <div className="font-display text-xl font-bold text-white mb-3">{title}</div>
      <p className="text-sm text-white/50 leading-relaxed mb-4">{desc}</p>
      <span className="inline-block bg-[#D4A843]/10 border border-[#D4A843]/30 px-2.5 py-1 rounded font-mono text-[10px] text-[#D4A843] tracking-widest">
        {tag}
      </span>
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc, children }: {
  icon: string; title: string; desc: string; children?: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7 hover:border-white/[0.12] transition-colors">
      <div className="text-2xl mb-5">{icon}</div>
      <div className="font-display text-lg font-bold text-white mb-2.5">{title}</div>
      <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
      {children}
    </div>
  );
}

// ─── Track record (verified-only) ──────────────────────────────────────────────
function TrackRecordInline() {
  // Hero strip. Shows verified numbers only when TRACK_RECORD.verified is true;
  // otherwise a link to the independent track record. Pairs is a plain fact.
  return (
    <div className="flex items-center gap-8">
      {TRACK_RECORD.verified && TRACK_RECORD.winRate ? (
        <>
          <div>
            <div className="font-display text-3xl font-black text-white">{TRACK_RECORD.winRate}</div>
            <div className="text-[10px] text-white/25 tracking-widest mt-1">WIN RATE · VERIFIED</div>
          </div>
          {TRACK_RECORD.riskReward && (
            <>
              <div className="w-px h-10 bg-white/[0.08]" />
              <div>
                <div className="font-display text-3xl font-black text-white">{TRACK_RECORD.riskReward}</div>
                <div className="text-[10px] text-white/25 tracking-widest mt-1">AVG RISK / REWARD</div>
              </div>
            </>
          )}
        </>
      ) : (
        <Link
          href={TRACK_RECORD.verifiedUrl || "#track-record"}
          className="group inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843]" />
          Track record — independently verified
          <span className="text-[#D4A843] group-hover:translate-x-0.5 transition-transform">→</span>
        </Link>
      )}
      <div className="w-px h-10 bg-white/[0.08]" />
      <div>
        <div className="font-display text-3xl font-black text-white">{TRACK_RECORD.pairs}</div>
        <div className="text-[10px] text-white/25 tracking-widest mt-1">PAIRS MONITORED</div>
      </div>
    </div>
  );
}

function TrackRecordSection() {
  // Full-width proof block. Verified numbers, or an honest pending state.
  if (TRACK_RECORD.verified && TRACK_RECORD.winRate) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 rounded-2xl border border-white/[0.07] overflow-hidden divide-x divide-white/[0.06]">
        <div className="bg-white/[0.03] p-8 text-center">
          <div className="font-display text-5xl font-black leading-none mb-2 text-[#D4A843]">{TRACK_RECORD.winRate}</div>
          <div className="text-xs text-white/30 tracking-widest uppercase">Win rate · verified</div>
        </div>
        <div className="bg-white/[0.03] p-8 text-center">
          <div className="font-display text-5xl font-black leading-none mb-2 text-white">{TRACK_RECORD.riskReward}</div>
          <div className="text-xs text-white/30 tracking-widest uppercase">Avg risk / reward</div>
        </div>
        <div className="bg-white/[0.03] p-8 text-center">
          <div className="font-display text-5xl font-black leading-none mb-2 text-[#D4A843]">{TRACK_RECORD.maxDrawdown}</div>
          <div className="text-xs text-white/30 tracking-widest uppercase">Max drawdown</div>
        </div>
        <div className="bg-white/[0.03] p-8 text-center">
          <div className="font-display text-5xl font-black leading-none mb-2 text-white">{TRACK_RECORD.pairs}</div>
          <div className="text-xs text-white/30 tracking-widest uppercase">Pairs monitored</div>
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-[#D4A843]/20 bg-[#D4A843]/[0.04] p-8 md:p-10">
      <div className="font-display text-xl font-bold text-white mb-2">A track record you can check yourself</div>
      <p className="text-sm text-white/50 leading-relaxed max-w-2xl mb-6">
        We don&apos;t put win-rate banners on the homepage. Every live result will be published on an
        independent, read-only account you can audit trade by trade — so the numbers mean something.
        {" "}It goes live here as the verified history builds.
      </p>
      {TRACK_RECORD.verifiedUrl ? (
        <Link href={TRACK_RECORD.verifiedUrl}
          className="inline-flex items-center gap-2 rounded-xl bg-[#D4A843] px-6 py-3 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
          View verified account →
        </Link>
      ) : (
        <span className="inline-block rounded-lg border border-white/[0.1] px-4 py-2 font-mono text-[11px] text-white/40 tracking-widest">
          VERIFICATION IN PROGRESS
        </span>
      )}
    </div>
  );
}

// ─── Price Card (model only — no published price) ───────────────────────────────
function PriceCard({ tier, tagline, desc, features, featured }: {
  tier: string; tagline: string; desc: string;
  features: string[]; featured?: boolean;
}) {
  return (
    <div className={`relative rounded-2xl border p-8 ${
      featured
        ? "border-[#D4A843]/40 bg-gradient-to-b from-[#D4A843]/[0.06] to-transparent"
        : "border-white/[0.07] bg-white/[0.03]"
    }`}>
      {featured && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D4A843] text-black text-[11px] font-bold px-4 py-1 rounded-full font-display whitespace-nowrap">
          Most chosen
        </div>
      )}
      <div className="text-xs text-white/30 tracking-widest uppercase font-medium mb-3">{tier}</div>
      <div className="font-display text-2xl font-black text-white leading-tight mb-1">{tagline}</div>
      <p className="text-sm text-white/50 mt-4 mb-6 leading-relaxed">{desc}</p>
      <div className="h-px bg-white/[0.06] mb-6" />
      <div className="flex flex-col gap-3 mb-8">
        {features.map((f, i) => (
          <div key={i} className="flex items-center gap-3 text-sm text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843] flex-shrink-0" />
            {f}
          </div>
        ))}
      </div>
      <Link
        href="/contact"
        className={`block text-center py-3 rounded-xl text-sm font-bold font-display transition-all ${
          featured
            ? "bg-[#D4A843] text-black hover:bg-[#E8C050]"
            : "border border-white/[0.12] text-white/60 hover:border-white/25 hover:text-white"
        }`}
      >
        Request access
      </Link>
    </div>
  );
}

// ─── Testimonial ──────────────────────────────────────────────────────────────
function Testimonial({ quote, name, role, initials }: {
  quote: string; name: string; role: string; initials: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7">
      <p className="text-sm text-white/50 leading-relaxed italic mb-6">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-[#D4A843]/10 border border-[#D4A843]/20 flex items-center justify-center font-display text-xs font-bold text-[#D4A843]">
          {initials}
        </div>
        <div>
          <div className="text-sm font-bold text-white font-display">{name}</div>
          <div className="text-xs text-white/30 mt-0.5">{role}</div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Head>
        <title>XauTrendLab — a confirmation-based platform for Gold &amp; forex</title>
        <meta name="description" content="XauTrendLab is a software platform that monitors Gold and 5 major forex pairs and waits for multi-layer confirmation before it signals an entry. Built for disciplined, prop-firm-style trading. Not financial advice." />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          .font-display { font-family: 'Outfit', sans-serif; }
          @keyframes ticker { from { transform: translateX(0) } to { transform: translateX(-50%) } }
          .animate-ticker { animation: ticker 28s linear infinite; }
          @keyframes fadein { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
          .animate-fadein { animation: fadein 0.7s ease both; }
          .animate-fadein-2 { animation: fadein 0.7s 0.15s ease both; }
          .animate-fadein-3 { animation: fadein 0.7s 0.3s ease both; }
          @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:0.3} }
          .pulse-dot { animation: pulse-dot 2s infinite; }
        `}</style>
      </Head>

      <SiteLayout>

        {/* TICKER */}
        <TickerBar />

        {/* HERO */}
        <section className="mx-auto max-w-7xl px-6 pt-20 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <div>
              <h1 className="animate-fadein-2 font-display text-5xl md:text-6xl font-black leading-[1.03] tracking-tight text-white mb-6">
                It waits for the<br />trade to prove<br />itself <span className="text-[#D4A843]">first.</span>
              </h1>

              <p className="animate-fadein-3 text-lg text-white/50 leading-relaxed max-w-lg mb-6">
                XauTrendLab watches Gold and five major forex pairs and does nothing until a setup clears
                every one of its checks. You keep control of the account — it just refuses to enter on a guess.
              </p>

              <p className="text-xs text-white/30 leading-relaxed max-w-lg mb-10">
                XTL is a software platform, not financial advice, and it doesn&apos;t promise profits. Trading carries
                substantial risk.{" "}
                <Link href="/risk-disclosure" className="text-white/50 underline underline-offset-2 hover:text-white">
                  Read the risk disclosure
                </Link>.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-12">
                <Link href="/contact"
                  className="rounded-xl bg-[#D4A843] px-7 py-3.5 text-center text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                  Request access →
                </Link>
                <Link href="#how-it-works"
                  className="rounded-xl border border-white/[0.12] px-7 py-3.5 text-center text-sm font-medium text-white/60 hover:border-white/25 hover:text-white transition-all">
                  See how it works
                </Link>
              </div>

              <TrackRecordInline />
            </div>

            {/* Right — Illustrative product card */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                <span className="font-mono text-[11px] text-white/40 tracking-widest">XTL · XAUUSD · H1</span>
                <span className="font-mono text-[10px] text-white/30 tracking-widest border border-white/[0.1] rounded px-2 py-0.5">
                  ILLUSTRATIVE
                </span>
              </div>

              <div className="h-36 px-4 pt-3">
                <HeroChart />
              </div>

              <div className="px-4 pb-3 flex flex-col gap-1.5 mt-2">
                {[
                  { label: "STATE",         val: "REV_WATCH · ENTRY_READY", cls: "text-[#D4A843]",  bg: "bg-[#D4A843]/[0.06] border-[#D4A843]/20" },
                  { label: "FROZEN ZONE",   val: "2,318.45 — 2,321.80",    cls: "text-blue-400",    bg: "border-white/[0.05]" },
                  { label: "DIRECTION",     val: "BUY",                     cls: "text-emerald-400", bg: "border-white/[0.05]" },
                  { label: "NEWS RISK",     val: "CLEAR · All 6 pairs",     cls: "text-emerald-400", bg: "bg-emerald-500/[0.05] border-emerald-500/15" },
                  { label: "ENTRY TRIGGER", val: "LIVE > 2,336.86",         cls: "text-[#D4A843]",  bg: "border-white/[0.05]" },
                ].map(({ label, val, cls, bg }) => (
                  <div key={label} className={`flex items-center justify-between px-3 py-2 rounded-lg border ${bg}`}>
                    <span className="font-mono text-[10px] text-white/30 tracking-wider">{label}</span>
                    <span className={`font-mono text-[11px] font-semibold ${cls}`}>{val}</span>
                  </div>
                ))}
              </div>

              <div className="px-4 pb-4 pt-1">
                <p className="font-mono text-[9px] text-white/20 tracking-wider leading-relaxed">
                  Example of the signal state screen. Not a live trade or a performance claim.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COMPATIBLE WITH */}
        <div className="border-y border-white/[0.06] bg-white/[0.02] py-5">
          <div className="mx-auto max-w-7xl px-6 flex items-center gap-8">
            <span className="text-[11px] text-white/20 tracking-widest uppercase whitespace-nowrap">Works with</span>
            <div className="w-px h-5 bg-white/[0.08]" />
            <div className="flex items-center gap-10 flex-1">
              {["FTMO", "E8 Funding", "The Funded Trader", "My Forex Funds", "MetaTrader 5"].map(name => (
                <span key={name} className="font-display text-sm font-bold text-white/20 whitespace-nowrap">{name}</span>
              ))}
            </div>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-24">
          <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">How it works</div>
          <h2 className="font-display text-5xl font-black text-white tracking-tight mb-5">How XTL decides<br />to enter a trade.</h2>
          <p className="text-lg text-white/40 max-w-xl mb-14 leading-relaxed">
            It doesn&apos;t try to predict where price is going. It waits for the market to confirm itself at
            each stage, and most potential setups get thrown out before they ever become a signal.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 rounded-2xl border border-white/[0.07] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
            <Step num="01" title="Detect" tag="MULTI-TF · 24/5"
              desc="XTL continuously scans Gold and the major forex pairs, marking the structural zones that matter across timeframes. When price approaches one, it starts watching closely." />
            <Step num="02" title="Validate" tag="NEWS · MACRO · STRUCTURE"
              desc="Each possible setup has to clear layered checks — market structure, news risk, macro conditions, execution quality and timing. Anything that fails a check is dropped." />
            <Step num="03" title="Execute" tag="MT5 · AUTOMATED · AUDITED"
              desc="Only when every check lines up does XTL raise an entry signal, with defined risk and a plain-language reason for the trade. Connect MT5 if you want it to place the order for you." />
          </div>
        </section>

        {/* FROM THE DESK — human voice */}
        {/* Replace the placeholder name/role and the copy with the founder's real words and a real photo. */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-3xl px-6">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-6">Why we built it</div>
            <p className="font-display text-2xl md:text-3xl font-bold text-white leading-snug mb-6">
              Most of the money I lost early on came from entering too soon — on a wick, a feeling, a
              forming candle. XTL is the rule I wish I&apos;d had: don&apos;t touch it until it&apos;s confirmed.
            </p>
            <p className="text-base text-white/50 leading-relaxed mb-8">
              It won&apos;t make you rich overnight, and we won&apos;t pretend otherwise. There&apos;s no martingale,
              no grid, no guaranteed-return claim. It&apos;s a discipline-first platform — it does the waiting that&apos;s
              hard to do by hand, and it shows you exactly why it did or didn&apos;t take a trade.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center font-display text-xs font-bold text-white/40">
                {/* founder initials / photo */}
                —
              </div>
              <div>
                <div className="text-sm font-bold text-white font-display">Founder name</div>
                <div className="text-xs text-white/30 mt-0.5">Founder, XauTrendLab</div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">What&apos;s inside</div>
            <h2 className="font-display text-5xl font-black text-white tracking-tight mb-5">The parts that<br />do the work.</h2>
            <p className="text-lg text-white/40 max-w-xl mb-14 leading-relaxed">
              Each of these exists to stop a specific way traders lose money — not to pad a feature list.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <FeatureCard icon="⚡" title="Confirmation-based entries"
                desc="XTL never enters on a wick, a forming candle or a prediction. Every entry needs a fully closed candle confirming the setup, which removes a whole class of false signals." />
              <FeatureCard icon="🛡" title="News-risk filter"
                desc="It knows the economic calendar and blocks entries around high-impact events — FOMC, NFP, CPI, rate decisions, central-bank speeches — per symbol, not blanket." />
              <FeatureCard icon="🧠" title="Layered scoring"
                desc="Each setup is scored across independent checks. Macro bias, news risk, structure quality and execution conditions are weighed before anything is approved." />
              <FeatureCard icon="📊" title="6 pairs covered"
                desc="Gold and the five major USD pairs, each with its own parameters, event list and risk settings rather than one-size-fits-all.">
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {["XAUUSD","EURUSD","GBPUSD","USDJPY","USDCAD","USDCHF"].map(p => (
                    <span key={p} className="bg-white/[0.04] border border-white/[0.07] px-2 py-0.5 rounded font-mono text-[10px] text-white/40">{p}</span>
                  ))}
                </div>
              </FeatureCard>
              <FeatureCard icon="🔗" title="MT5 integration"
                desc="Connect a MetaTrader 5 account and XTL can place the order, set SL/TP, size the position and manage the trade — or leave execution entirely to you." />
              <FeatureCard icon="📋" title="A reason for every signal"
                desc="Each signal carries a human-readable note explaining why it was approved or blocked. No black box — you can always see the logic." />
            </div>
          </div>
        </section>

        {/* PROP FUNDING */}
        <section id="prop-funding" className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
              <div>
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">Prop evaluations</div>
                <h2 className="font-display text-5xl font-black text-white tracking-tight mb-6">Suited to<br />evaluation rules.</h2>
                <p className="text-base text-white/40 leading-relaxed mb-8">
                  The confirmation-based approach fits the structured environment of a prop evaluation —
                  consistent entries, defined risk, no martingale, no grid. It can help you respect the rules;
                  it can&apos;t guarantee you pass.
                </p>
                <ul className="flex flex-col gap-4 mb-10">
                  {[
                    "Automated trading allowed on all major prop firms",
                    "The same rules on every trade — nothing improvised",
                    "News filter helps avoid daily-loss-limit breaches",
                    "No prohibited strategies — clean, transparent execution",
                    "Full trade audit trail for compliance review",
                  ].map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/50">
                      <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4A843] px-7 py-3.5 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                  Talk to us about your evaluation →
                </Link>
              </div>

              <div>
                <p className="text-[11px] text-white/20 tracking-widest uppercase font-medium mb-5">Compatible prop firms</p>
                <div className="flex flex-col gap-3">
                  {[
                    { code: "FTMO", name: "FTMO",               detail: "Automated allowed · MT5 support", featured: true },
                    { code: "E8",   name: "E8 Funding",          detail: "Automated allowed · MT5 support",  featured: false },
                    { code: "TFT",  name: "The Funded Trader",   detail: "Multiple account sizes · Automated allowed", featured: false },
                    { code: "MFF",  name: "My Forex Funds",      detail: "MT5 support",              featured: false },
                  ].map(p => (
                    <div key={p.code} className={`flex items-center gap-4 rounded-xl border px-5 py-4 ${
                      p.featured ? "border-[#D4A843]/30 bg-[#D4A843]/[0.04]" : "border-white/[0.07] bg-white/[0.02]"
                    }`}>
                      <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center font-display text-[11px] font-black text-white/40">
                        {p.code}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-display text-sm font-bold text-white">{p.name}</div>
                        <div className="text-xs text-white/30 mt-0.5">{p.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-white/20 mt-4 leading-relaxed">
                  Check each firm&apos;s current rules yourself — they change, and they vary by program.
                </p>
              </div>
            </div>

            {/* Track record / proof */}
            <div id="track-record" className="mt-16 scroll-mt-24">
              <TrackRecordSection />
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">Traders using XTL</div>
            <h2 className="font-display text-5xl font-black text-white tracking-tight mb-14">What traders say.</h2>
            {TESTIMONIALS.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {TESTIMONIALS.map((t, i) => (
                  <Testimonial key={i} quote={t.quote} name={t.name} role={t.role} initials={t.initials} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] p-10 text-center">
                <p className="text-sm text-white/40 leading-relaxed max-w-xl mx-auto">
                  Real reviews from real users will appear here as we collect them, with permission.
                  We&apos;d rather show nothing than make quotes up.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* PRICING — model only, contact to buy */}
        <section id="pricing" className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">Access &amp; pricing</div>
            <h2 className="font-display text-5xl font-black text-white tracking-tight mb-5">Pricing built<br />around your setup.</h2>
            <p className="text-lg text-white/40 max-w-xl mb-14 leading-relaxed">
              Three levels of access, depending on how many live accounts you run and what you need from us.
              Tell us your setup and we&apos;ll send pricing that fits — no public price list, no pressure.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <PriceCard tier="Starter" tagline="Try it in paper mode"
                desc="Full platform access in paper trading. See every signal, every reason, every trade before any money is at risk."
                features={["All 6 pairs · H1 signals","Signal + reason dashboard","News-risk monitoring","Paper trading mode"]} />
              <PriceCard tier="Live" tagline="One live MT5 account" featured
                desc="Full automation on a single live account. The usual choice for a prop evaluation or a funded account."
                features={["Everything in Starter","1 live MT5 account","Automated execution","Position management","Full trade audit trail","Priority support"]} />
              <PriceCard tier="Multi" tagline="Several accounts + extras"
                desc="For traders running multiple funded accounts who want deeper analytics and early access to new pairs."
                features={["Everything in Live","Up to 5 MT5 accounts","Advanced performance analytics","Early access · new features","Dedicated onboarding"]} />
            </div>
            <p className="text-xs text-white/30 mt-8 max-w-xl leading-relaxed">
              Pricing is quoted per setup. XTL is a platform you operate — it isn&apos;t a managed account or an
              investment scheme, and nothing here is a promise of profit.
            </p>
          </div>
        </section>

        {/* FOR PARTNERS (B2B) */}
        <section className="border-t border-white/[0.06] bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-4">For brokers &amp; prop firms</div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-white tracking-tight mb-5">Offer XTL inside<br />your own platform.</h2>
                <p className="text-lg text-white/40 leading-relaxed mb-8 max-w-xl">
                  Embed XTL&apos;s confirmation-based signals and analytics in your broker or prop-firm platform to keep
                  traders engaged and active — white-label or via API, across MT5, cTrader and TradingView. We build
                  the engine; you ship it under your brand.
                </p>
                <Link href="/partners"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4A843] px-7 py-3.5 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                  Explore partnerships →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { t: "White-label", d: "Your brand, our engine" },
                  { t: "API access", d: "Signals + analytics, programmatic" },
                  { t: "Embedded widgets", d: "Drop into your existing UI" },
                  { t: "Engagement & retention", d: "Keep traders active" },
                ].map((x) => (
                  <div key={x.t} className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-5">
                    <div className="font-display text-sm font-bold text-white mb-1">{x.t}</div>
                    <div className="text-xs text-white/40 leading-relaxed">{x.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <div className="font-mono text-[11px] text-[#D4A843] tracking-widest uppercase mb-5">Ready to look closer</div>
            <h2 className="font-display text-5xl font-black text-white tracking-tight mb-6">See whether it<br />earns a place.</h2>
            <p className="text-lg text-white/40 leading-relaxed mb-10">
              Start in paper mode, watch how it decides, and connect a live account only when you&apos;re
              satisfied it fits how you trade.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact"
                className="rounded-xl bg-[#D4A843] px-8 py-4 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display">
                Request access →
              </Link>
              <Link href="#how-it-works"
                className="rounded-xl border border-white/[0.12] px-8 py-4 text-sm font-medium text-white/50 hover:text-white hover:border-white/25 transition-all">
                How it works
              </Link>
            </div>
            <p className="text-xs text-white/25 mt-8 leading-relaxed">
              Trading Gold and forex carries substantial risk and can result in losses.{" "}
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

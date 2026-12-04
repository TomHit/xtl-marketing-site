import Link from "next/link";

/* ─────────────────────────────────────────────────────────────────────────────
   Site footer.
   - Links point to real pages in /pages. Verify any you haven't built yet
     (notably /docs and the Discord URL) and remove or update as needed.
   - CONTACT_EMAIL, DISCORD_URL and LEGAL_ENTITY are placeholders — fill them in.
   - To use: in components/SiteLayout.tsx, replace the existing <footer>…</footer>
     block with  <SiteFooter />  and  import SiteFooter from "./SiteFooter";
   ──────────────────────────────────────────────────────────────────────────── */

const CONTACT_EMAIL = "hello@xautrendlab.com";      // TODO: real inbox
const DISCORD_URL = "";                             // TODO: real invite link, or remove the link
const LEGAL_ENTITY = "XauTrendLab";                 // TODO: registered company name + no., if any
const YEAR = new Date().getFullYear();

type FooterLink = { label: string; href: string; external?: boolean };

const COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Product",
    links: [
      { label: "Product", href: "/product" },
      { label: "Offerings", href: "/offerings" },
      { label: "Playbook", href: "/playbook" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Request access", href: "/contact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Docs", href: "/docs" }, // TODO: verify this route exists
      ...(DISCORD_URL ? [{ label: "Discord community", href: DISCORD_URL, external: true }] : []),
      { label: "Log in", href: "/login" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Risk disclosure", href: "/risk-disclosure" },
      { label: "Terms of service", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Cookies", href: "/cookies" },
    ],
  },
];

function FooterLinkItem({ link }: { link: FooterLink }) {
  const cls = "text-sm text-white/45 hover:text-white transition-colors";
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={cls}>
      {link.label}
    </Link>
  );
}

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-black/40">
      <div className="mx-auto max-w-7xl px-6">

        {/* Top: brand + link columns */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-12">

          {/* Brand block */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-5">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-md font-display text-sm font-extrabold text-black"
                style={{ background: "#D4A843", letterSpacing: "-0.02em" }}
              >
                X
              </div>
              <span className="font-display text-base font-bold tracking-[0.08em] text-white">
                TRENDLAB
              </span>
            </div>
            <p className="text-sm text-white/45 leading-relaxed max-w-xs mb-6">
              A confirmation-based trading tool for Gold and the major forex pairs.
              It waits for each setup to prove itself — you stay in control of the account.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-sm text-white/45 hover:text-white transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          {/* Link columns */}
          <div className="md:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <div className="text-[11px] font-medium uppercase tracking-widest text-white/30 mb-4">
                  {col.heading}
                </div>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <FooterLinkItem link={link} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Risk warning block */}
        <div className="border-t border-white/[0.06] py-8">
          <p className="text-xs leading-relaxed text-white/30 max-w-4xl">
            <span className="font-semibold text-white/45">Risk warning. </span>
            XauTrendLab is a software tool. It is not a broker, investment adviser, or money
            manager, and nothing on this site is financial advice or a recommendation to trade.
            Trading Gold, foreign exchange, and other leveraged products carries a high level of
            risk and is not suitable for everyone. You can lose some or all of your capital — and,
            on leveraged accounts, more than your initial deposit. Past performance and any
            simulated or illustrative results are not reliable indicators of future results. Only
            trade with money you can afford to lose, and seek independent advice if you are unsure.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/[0.06] py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/30">
            © {YEAR} {LEGAL_ENTITY}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/risk-disclosure" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Risk disclosure
            </Link>
            <Link href="/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Privacy
            </Link>
            <span className="text-xs text-white/30">Not financial advice.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

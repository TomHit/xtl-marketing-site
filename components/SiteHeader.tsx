import Link from "next/link";

const itemBtn =
  "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-colors";

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-md font-display text-sm font-extrabold text-black"
        style={{ background: "#D4A843", letterSpacing: "-0.02em" }}
      >
        X
      </span>
      <span className="font-display text-base font-bold tracking-[0.08em] text-white">
        TRENDLAB
      </span>
    </Link>
  );
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0b0b0e]/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo — pinned left */}
        <Brand />

        {/* Desktop nav — right */}
        <nav className="hidden items-center gap-2 md:flex">
          <Link className={itemBtn} href="/product">Product</Link>
          <Link className={itemBtn} href="/offerings">Offerings</Link>
          <Link className={itemBtn} href="/playbook">Playbook</Link>
          <Link className={itemBtn} href="/pricing">Pricing</Link>
          <a
            href="/login?next=preview"
            className="ml-2 rounded-xl bg-[#D4A843] px-5 py-2.5 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display"
          >
            Live Preview
          </a>
        </nav>

        {/* Mobile — right */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="/login?next=preview"
            className="inline-flex items-center rounded-xl bg-[#D4A843] px-4 py-2 text-sm font-bold text-black hover:bg-[#E8C050] transition-all font-display"
          >
            Live Preview
          </a>
        </div>
      </div>
    </header>
  );
}

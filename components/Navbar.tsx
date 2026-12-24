"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/lib/prd-data";

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/demo", label: "Live Demo" },
  { href: "/agents", label: "Agents" },
  { href: "/architecture", label: "Architecture" },
  { href: "/use-cases", label: "Use Cases" },
  { href: "/governance", label: "Governance" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sky-500/15 bg-[#040712]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-sky-400/30 bg-[#050816] shadow-[0_0_20px_rgba(56,189,248,0.22)]">
            <img
              src={BRAND.logoPath}
              alt={`${BRAND.name} logo`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-[0.14em] text-white">
              VYTRAX<span className="text-gradient-brand">AI</span>
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-wider text-slate-400 uppercase hidden sm:block">
              Change Intelligence
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-sky-500/20 to-violet-500/20 text-white border border-sky-400/30 shadow-sm"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/#blueprint"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200 transition hover:bg-sky-500/20 hover:border-sky-400/50"
          >
            PRD Blueprint
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen(!open)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 hover:text-white"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#060b1d]/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-2.5 text-sm font-medium ${
                  active
                    ? "bg-sky-500/15 text-sky-200 border border-sky-400/25"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#blueprint"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-200"
          >
            View PRD Blueprint
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
}

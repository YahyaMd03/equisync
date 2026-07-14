import Link from "next/link";
import { Bell } from "lucide-react";

const navLinks = [
  { label: "Platform", href: "#", active: true },
  { label: "Agents", href: "#" },
  { label: "Market", href: "#" },
  { label: "Pricing", href: "#" },
];

export function Navbar() {
  return (
    <nav
      className="fixed top-0 w-full flex justify-between items-center px-8 h-16 bg-[#0e0e0f]/80 backdrop-blur-xl z-100 border-b border-eq-outline-variant/5"
      aria-label="Main navigation"
    >
      <Link
        href="/"
        className="text-2xl font-bold tracking-tighter text-[#8ff5ff] font-heading"
      >
        EquiSynth
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={
              link.active
                ? "font-heading font-bold tracking-tight text-sm text-[#8ff5ff] border-b-2 border-[#8ff5ff] pb-1"
                : "font-heading font-bold tracking-tight text-sm text-eq-secondary hover:text-[#8ff5ff] transition-colors"
            }
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-6">
        <button
          aria-label="Notifications"
          className="text-eq-secondary cursor-pointer hover:text-[#8ff5ff] transition-all"
        >
          <Bell className="size-5" />
        </button>
        <Link
          href="/login"
          className="bg-[#8ff5ff]/10 text-[#8ff5ff] px-5 py-2 rounded-md font-heading font-bold text-sm border border-[#8ff5ff]/20 hover:bg-[#8ff5ff]/20 transition-all"
        >
          Log In
        </Link>
        <Link
          href="/login"
          className="bg-linear-to-r from-[#8ff5ff] to-eq-primary-container text-eq-on-primary px-5 py-2 rounded-md font-heading font-bold text-sm hover:brightness-110 active:scale-95 transition-all duration-200 shadow-[0_0_20px_rgba(143,245,255,0.15)]"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}

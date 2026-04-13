import Link from "next/link";

const footerLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "API Status", href: "#" },
  { label: "Security", href: "#" },
];

export function Footer() {
  return (
    <footer className="w-full flex flex-col items-center gap-6 px-8 py-12 bg-[#0e0e0f] border-t border-[#8ff5ff]/10">
      <div className="flex flex-wrap justify-center gap-8 mb-4">
        {footerLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-[10px] text-[#e3e2e3]/60 uppercase tracking-[0.2em] hover:text-[#8ff5ff] transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="text-[#8ff5ff] font-bold text-xl tracking-tighter font-heading">
        EquiSynth
      </div>

      <p className="text-[10px] text-[#e3e2e3]/40 uppercase tracking-[0.2em] text-center max-w-md">
        © 2024 EquiSynth Automation Labs. High-frequency execution systems.
        Institutional Tier.
      </p>
    </footer>
  );
}

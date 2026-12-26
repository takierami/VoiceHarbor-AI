import Link from "next/link";
import { brand, navLinks } from "@/lib/brand";
import { BrandLogo } from "./brand-logo";
export function Footer() {
  return (
    <footer className="bg-navy py-12 text-sm text-slate-300">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-9">
          <div>
            <Link
              href="/"
              className="flex items-center gap-3 text-lg font-semibold text-white"
            >
              <BrandLogo />
              {brand.name}
            </Link>
            <p className="mt-4">{brand.slogan}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-7 gap-y-3">
            {[
              ...navLinks,
              { href: "/#calculator", label: "Missed-call calculator" },
              { href: brand.booking, label: "Book a Free Demo" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div>
            <p className="mb-3 font-semibold text-white">Contact</p>
            <a href={`mailto:${brand.email}`} className="hover:underline">
              {brand.email}
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-6 border-t border-white/15 pt-6">
          <span className="mr-auto">
            © {new Date().getFullYear()} {brand.name}
          </span>
          <Link href="/privacy">Privacy & cookies</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}

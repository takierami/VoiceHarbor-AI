import Link from "next/link";
import { Share2, MessageCircle, Video, Mail } from "lucide-react";
import { brand, navLinks } from "@/lib/brand";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Separator } from "@/components/ui/separator";

const socialLinks = [
  { icon: Share2, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: MessageCircle, href: "https://twitter.com", label: "Twitter" },
  { icon: Video, href: "https://youtube.com", label: "YouTube" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-navy text-white">
      <div className="container mx-auto px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <BrandLogo />
              <span className="text-lg font-bold">{brand.name}</span>
            </Link>
            <p className="text-sm leading-relaxed text-blue-100/70">
              {brand.supportingStatement}
            </p>
            <p className="text-sm text-blue-100/70">{brand.primaryMessage}</p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-100/90">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-blue-100/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-100/90">
              Contact
            </h3>
            <a
              href={`mailto:${brand.email}`}
              className="flex items-center gap-2 text-sm text-blue-100/70 transition-colors hover:text-white"
            >
              <Mail className="size-4" />
              {brand.email}
            </a>
            <p className="mt-4 text-sm text-blue-100/70">
              Serving businesses across North America and beyond.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-100/90">
              Follow Us
            </h3>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-100/70 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-blue-100/60 sm:flex-row">
          <p>
            &copy; {year} {brand.name}. All rights reserved.
          </p>
          <p>{brand.positioning}</p>
        </div>
      </div>
    </footer>
  );
}

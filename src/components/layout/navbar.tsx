"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, ArrowRight } from "lucide-react";
import { brand, navLinks } from "@/lib/brand";
import { BrandLogo } from "./brand-logo";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
export function Navbar() {
  const [open, setOpen] = useState(false);
  const links = navLinks.map(({ label, href }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      className="py-3 text-[15px] font-medium text-slate-700 hover:text-electric"
    >
      {label}
    </Link>
  ));
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white">
      <div className="wrap flex h-[70px] items-center justify-between lg:h-[84px]">
        <Link
          href="/"
          className="flex items-center gap-2 text-[19px] font-bold tracking-[-.04em] sm:text-[23px]"
        >
          <BrandLogo size="lg" />
          <span>
            VoiceHarbor <span className="text-electric">AI</span>
          </span>
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-6 lg:flex xl:gap-9"
        >
          {links}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={brand.booking}
            className="primary hidden min-[480px]:inline-flex lg:px-5"
          >
            Book a Free Demo <ArrowRight size={18} />
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="grid size-11 place-items-center lg:hidden"
            >
              <Menu />
            </SheetTrigger>
            <SheetContent className="overflow-y-auto px-4">
              <SheetHeader className="px-0">
                <SheetTitle>{brand.name}</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col">
                {links}
                <Link
                  href={brand.booking}
                  onClick={() => setOpen(false)}
                  className="primary mt-4"
                >
                  Book a Free Demo
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

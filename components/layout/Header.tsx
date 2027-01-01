"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const isDarkBar = isHome || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,color,backdrop-filter,box-shadow] duration-500 ${
        open
          ? "border-b border-ivory/15 bg-navy text-ivory"
          : isHome
            ? scrolled
              ? "border-b border-gold/20 bg-navy-deep/92 text-ivory shadow-lg shadow-black/25 backdrop-blur-xl"
              : "border-b border-ivory/10 bg-navy-deep/35 text-ivory backdrop-blur-md"
            : scrolled
              ? "border-b border-navy/12 bg-ivory/95 text-navy shadow-sm backdrop-blur-xl"
              : "border-b border-navy/10 bg-ivory text-navy"
      }`}
    >
      <ScrollProgress />
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo light={isDarkBar} onClick={close} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-xs font-medium uppercase tracking-[0.2em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-gold after:transition-transform after:duration-300 ${
                      isDarkBar
                        ? active
                          ? "text-ivory after:scale-x-100"
                          : "text-ivory/75 hover:text-ivory after:scale-x-0 hover:after:scale-x-100"
                        : active
                          ? "text-navy after:scale-x-100"
                          : "text-slate hover:text-navy after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={`hidden items-center gap-2 border px-5 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] transition-all duration-300 sm:inline-flex ${
              isDarkBar
                ? "border-gold/70 bg-gold/10 text-gold hover:bg-gold hover:text-navy"
                : "border-navy bg-navy text-ivory hover:border-gold hover:bg-gold hover:text-navy"
            }`}
          >
            Request Quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`-mr-2 flex h-11 w-11 items-center justify-center lg:hidden ${
              isDarkBar ? "text-ivory" : "text-navy"
            }`}
          >
            {open ? <CloseIcon width={24} height={24} /> : <MenuIcon width={24} height={24} />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-5rem)] overflow-y-auto bg-navy bg-blueprint text-ivory lg:hidden"
      >
        <Container className="flex h-full flex-col justify-between py-10">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-ivory/10 border-t border-b border-ivory/10">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`flex items-baseline gap-6 py-5 font-display text-4xl transition-colors ${
                      isActive(link.href) ? "text-gold" : "text-ivory hover:text-gold"
                    }`}
                  >
                    <span className="font-sans text-xs tabular-nums text-gold/80">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 space-y-4">
            <Link
              href="/contact"
              onClick={close}
              className={buttonClasses("gold", "w-full")}
            >
              Request a Quotation
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className={buttonClasses("outlineLight", "w-full")}
            >
              <WhatsAppIcon />
              WhatsApp · {site.contact.phoneDisplay}
            </a>
          </div>
        </Container>
      </div>
    </header>
  );
}

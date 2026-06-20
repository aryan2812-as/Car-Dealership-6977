import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Car } from "lucide-react";
import { DEALER_PHONE } from "../lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-line shadow-sm"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-white">
              <Car className="h-5 w-5" />
            </span>
            <span className="font-display text-[1.05rem] font-700 leading-tight text-ink">
              Jalandhar Car
              <span className="block text-[0.7rem] font-500 tracking-[0.16em] text-muted uppercase">
                Collection
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-500 transition-colors ${
                  isActive(l.href) ? "text-accent" : "text-ink-soft hover:text-accent"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href={`tel:${DEALER_PHONE.replace(/\s/g, "")}`} className="btn btn-primary">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>

          <button
            className="grid h-10 w-10 place-items-center rounded-lg text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-white md:hidden">
          <nav className="flex flex-col px-5 py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`py-3 text-base font-500 ${
                  isActive(l.href) ? "text-accent" : "text-ink"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={`tel:${DEALER_PHONE.replace(/\s/g, "")}`}
              className="btn btn-primary mt-2 w-full"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

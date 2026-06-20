import { Link } from "wouter";
import { Car, Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Youtube } from "lucide-react";
import {
  DEALER_PHONE,
  DEALER_EMAIL,
  DEALER_ADDRESS,
  DEALER_WHATSAPP,
  brands,
} from "../lib/data";

export function Footer() {
  return (
    <footer className="bg-ink text-gray-300">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-white">
                <Car className="h-5 w-5" />
              </span>
              <span className="font-display text-base font-700 leading-tight text-white">
                Jalandhar Car
                <span className="block text-[0.65rem] font-500 tracking-[0.16em] text-gray-400 uppercase">
                  Collection
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Punjab's trusted destination for premium, verified pre-owned cars. Quality you can drive home with confidence.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="#" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-accent transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-accent transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-accent transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-600 text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/inventory", label: "Inventory" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-600 text-white">Browse Brands</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {brands.slice(0, 6).map((b) => (
                <li key={b}>
                  <Link
                    href={`/inventory?brand=${encodeURIComponent(b)}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {b}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-600 text-white">Get in Touch</h4>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-accent mt-0.5" />
                <span className="text-gray-400">{DEALER_ADDRESS}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href={`tel:${DEALER_PHONE.replace(/\s/g, "")}`} className="text-gray-400 hover:text-white">
                  {DEALER_PHONE}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${DEALER_EMAIL}`} className="text-gray-400 hover:text-white break-all">
                  {DEALER_EMAIL}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`https://wa.me/${DEALER_WHATSAPP.replace(/[^\d]/g, "")}`}
                  className="text-gray-400 hover:text-white"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Jalandhar Car Collection. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 max-w-xl">
            All vehicle details, prices and images are for demonstration purposes only. Please verify in person before purchase.
          </p>
        </div>
      </div>
    </footer>
  );
}

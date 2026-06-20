import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Clock, Check, Facebook, Instagram, Youtube } from "lucide-react";
import { Layout } from "../components/layout";
import { Reveal } from "../components/reveal";
import {
  DEALER_PHONE, DEALER_EMAIL, DEALER_ADDRESS, DEALER_WHATSAPP,
} from "../lib/data";

const cards = [
  { icon: Phone, title: "Call Us", value: DEALER_PHONE, href: `tel:${DEALER_PHONE.replace(/\s/g, "")}` },
  { icon: Mail, title: "Email Us", value: DEALER_EMAIL, href: `mailto:${DEALER_EMAIL}` },
  { icon: MessageCircle, title: "WhatsApp", value: "Chat with us", href: `https://wa.me/${DEALER_WHATSAPP.replace(/[^\d]/g, "")}` },
  { icon: MapPin, title: "Visit Showroom", value: DEALER_ADDRESS, href: "#map" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <Layout>
      <section className="border-b border-line bg-paper-2">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
          <Reveal>
            <span className="eyebrow">Get in Touch</span>
            <h1 className="display mt-3 text-4xl sm:text-5xl">Contact Us</h1>
            <p className="mt-4 max-w-xl text-lg text-ink-soft">
              Have a question or want to book a test drive? Reach out — we're here to help.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05}>
              <a href={c.href} className="card-hover block h-full rounded-2xl border border-line bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="heading mt-4 text-base">{c.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{c.value}</p>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Form */}
          <Reveal>
            <div className="rounded-2xl border border-line p-6 sm:p-8">
              <h2 className="display text-2xl">Send us a message</h2>
              {sent ? (
                <div className="mt-6 flex items-center gap-2 rounded-xl bg-success-bg p-4 text-success">
                  <Check className="h-5 w-5" />
                  <span className="text-sm font-600">Message sent! We'll get back to you soon.</span>
                </div>
              ) : (
                <form
                  className="mt-6 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required placeholder="Full name" className="rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-accent" />
                    <input required type="tel" placeholder="Phone number" className="rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-accent" />
                  </div>
                  <input type="email" placeholder="Email (optional)" className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-accent" />
                  <input placeholder="Which car are you interested in?" className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-accent" />
                  <textarea rows={4} placeholder="Your message" className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-accent" />
                  <button type="submit" className="btn btn-primary w-full">Send Message</button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info */}
          <Reveal delay={0.1}>
            <div className="space-y-6">
              <div className="rounded-2xl border border-line p-6">
                <h3 className="heading flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5 text-accent" /> Showroom Hours
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                  <li className="flex justify-between"><span>Monday – Saturday</span><span className="font-600 text-ink">9:30 AM – 8:00 PM</span></li>
                  <li className="flex justify-between"><span>Sunday</span><span className="font-600 text-ink">10:00 AM – 5:00 PM</span></li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl border border-line" id="map">
                <iframe
                  title="map"
                  src="https://www.google.com/maps?q=Jalandhar,Punjab&output=embed"
                  className="h-64 w-full"
                  loading="lazy"
                />
              </div>

              <div className="rounded-2xl border border-line p-6">
                <h3 className="heading text-lg">Follow Us</h3>
                <div className="mt-4 flex gap-3">
                  {[Facebook, Instagram, Youtube].map((Icon, i) => (
                    <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent hover:bg-accent hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}

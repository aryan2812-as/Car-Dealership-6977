import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Eye, HandshakeIcon, Target, Search, FileCheck, Car, Key } from "lucide-react";
import { Layout } from "../components/layout";
import { Reveal } from "../components/reveal";
import { Counter } from "../components/counter";
import { stats, DEALER_PHONE } from "../lib/data";

const values = [
  { icon: ShieldCheck, title: "Trust", text: "Every car is inspected and honestly represented — no surprises after purchase." },
  { icon: Eye, title: "Transparency", text: "Full ownership and registration history shared openly before you decide." },
  { icon: Target, title: "Quality", text: "200-point inspections ensure only the best vehicles make it to our lot." },
];

const process = [
  { icon: Search, title: "Browse", text: "Explore our verified inventory online or at the showroom." },
  { icon: FileCheck, title: "Inspect", text: "Review complete records and book a free test drive." },
  { icon: Car, title: "Finance", text: "Get easy loan assistance through our partner banks." },
  { icon: Key, title: "Drive Home", text: "Complete paperwork and drive away with confidence." },
];

export default function About() {
  return (
    <Layout>
      <section className="border-b border-line bg-paper-2">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
          <Reveal>
            <span className="eyebrow">About Us</span>
            <h1 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
              Punjab's trusted name in pre-owned cars
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
              For over a decade, Jalandhar Car Collection has helped families across Punjab
              find reliable, quality pre-owned cars they can trust — backed by transparent
              records and honest service.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-line">
              <img src="/cars/showroom.jpg" alt="Showroom" className="aspect-[4/3] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Our Story</span>
            <h2 className="display mt-3 text-3xl sm:text-4xl">Built on honesty, driven by quality</h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              What started as a small lot on GT Road has grown into one of Jalandhar's most
              respected pre-owned car dealerships. Our philosophy has never changed — treat
              every customer like family and every car like our own.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              We inspect, verify and document each vehicle thoroughly so you always know
              exactly what you're buying. No hidden histories, no pressure — just good cars
              and honest advice.
            </p>
            <Link href="/inventory" className="btn btn-primary mt-7">
              Explore Inventory <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-ink">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-700 text-white sm:text-4xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-sm text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <Reveal>
          <div className="text-center">
            <span className="eyebrow">What we stand for</span>
            <h2 className="display mt-3 text-3xl sm:text-4xl">Our Values</h2>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((val, i) => (
            <Reveal key={val.title} delay={i * 0.07}>
              <div className="card-hover h-full rounded-2xl border border-line bg-white p-7 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent">
                  <val.icon className="h-6 w-6" />
                </span>
                <h3 className="heading mt-4 text-lg">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{val.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-paper-2 border-y border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow">Simple & easy</span>
              <h2 className="display mt-3 text-3xl sm:text-4xl">How It Works</h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="rounded-2xl border border-line bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-white">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-2xl font-700 text-line">0{i + 1}</span>
                  </div>
                  <h3 className="heading mt-4 text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 text-center">
        <Reveal>
          <span className="eyebrow">Our Mission</span>
          <h2 className="display mx-auto mt-4 max-w-3xl text-3xl sm:text-4xl">
            To make buying a pre-owned car as trustworthy as buying new.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn btn-primary">
              Visit Us <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${DEALER_PHONE.replace(/\s/g, "")}`} className="btn btn-outline">
              {DEALER_PHONE}
            </a>
          </div>
        </Reveal>
      </section>
    </Layout>
  );
}

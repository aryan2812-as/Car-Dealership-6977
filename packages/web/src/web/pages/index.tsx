import { Link } from "wouter";
import { motion } from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  FileText,
  Car as CarIcon,
  Banknote,
  Search,
  Phone,
} from "lucide-react";
import { Layout } from "../components/layout";
import { Reveal } from "../components/reveal";
import { Counter } from "../components/counter";
import { VehicleCard } from "../components/vehicle-card";
import {
  featuredVehicles,
  whyChooseUs,
  stats,
  brands,
  DEALER_PHONE,
} from "../lib/data";

const whyIcons = [ShieldCheck, FileText, CarIcon, Banknote, ShieldCheck, Phone];

export default function Index() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper-2">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="eyebrow"
              >
                Jalandhar · Punjab
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.05 }}
                className="display mt-4 text-[2.4rem] leading-[1.05] sm:text-5xl lg:text-[3.4rem]"
              >
                Find Your Perfect
                <span className="text-accent"> Pre-Owned Car</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="mt-5 max-w-md text-base leading-relaxed text-ink-soft"
              >
                Verified, inspected and transparently documented cars from
                Punjab's most trusted dealership. Drive home with total
                confidence.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link href="/inventory" className="btn btn-primary">
                  <Search className="h-4 w-4" />
                  Browse Inventory
                </Link>
                <a href={`tel:${DEALER_PHONE.replace(/\s/g, "")}`} className="btn btn-outline">
                  <Phone className="h-4 w-4" />
                  {DEALER_PHONE}
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-3xl border border-line shadow-xl shadow-accent/10">
                <img
                  src="/cars/fortuner.jpg"
                  alt="Featured car"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-line bg-white p-4 shadow-lg sm:block">
                <p className="text-xs text-muted">Now Available</p>
                <p className="font-display text-lg font-700 text-ink">
                  {featuredVehicles.length}+ Cars
                </p>
                <p className="text-xs text-success font-600">Inspected & Verified</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-700 text-accent sm:text-4xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Handpicked</span>
              <h2 className="display mt-3 text-3xl sm:text-4xl">Featured Vehicles</h2>
            </div>
            <Link
              href="/inventory"
              className="hidden items-center gap-1.5 text-sm font-600 text-accent hover:gap-2.5 transition-all sm:flex"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredVehicles.slice(0, 6).map((v, i) => (
            <Reveal key={v.slug} delay={i * 0.05}>
              <VehicleCard v={v} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/inventory" className="btn btn-outline">
            View all inventory <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Browse by brand */}
      <section className="bg-paper-2 border-y border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow">Shop by maker</span>
              <h2 className="display mt-3 text-3xl sm:text-4xl">Browse by Brand</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {brands.map((b, i) => (
              <Reveal key={b} delay={i * 0.04}>
                <Link
                  href={`/inventory?brand=${encodeURIComponent(b)}`}
                  className="card-hover flex h-24 items-center justify-center rounded-xl border border-line bg-white px-3 text-center"
                >
                  <span className="font-display text-sm font-600 text-ink">{b}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="text-center">
            <span className="eyebrow">The difference</span>
            <h2 className="display mt-3 text-3xl sm:text-4xl">Why Choose Us</h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-soft">
              We make buying a pre-owned car simple, honest and stress-free.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((w, i) => {
            const Icon = whyIcons[i % whyIcons.length];
            return (
              <Reveal key={w.title} delay={i * 0.05}>
                <div className="card-hover h-full rounded-2xl border border-line bg-white p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="heading mt-4 text-lg">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-center sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
            <h2 className="font-display text-3xl font-700 text-white sm:text-4xl">
              Ready to find your next car?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-gray-300">
              Visit our showroom or talk to our team. Book a free test drive today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/inventory" className="btn btn-primary">
                Browse Inventory <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${DEALER_PHONE.replace(/\s/g, "")}`}
                className="btn bg-white/10 text-white hover:bg-white/20"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </Layout>
  );
}

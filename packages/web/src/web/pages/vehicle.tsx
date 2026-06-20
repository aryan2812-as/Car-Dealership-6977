import { useState, useEffect } from "react";
import { Link, useParams } from "wouter";
import { motion } from "motion/react";
import {
  ArrowLeft, Check, Phone, MessageCircle, CalendarCheck, ShieldCheck,
  Fuel, Gauge, Calendar, Settings2, Users, Cog, X,
} from "lucide-react";
import { Layout } from "../components/layout";
import { VehicleCard, formatPrice, formatKm } from "../components/vehicle-card";
import {
  getVehicle, similarVehicles, DEALER_PHONE, DEALER_WHATSAPP,
} from "../lib/data";

function NotFound() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="display text-3xl">Vehicle not found</h1>
        <Link href="/inventory" className="btn btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" /> Back to Inventory
        </Link>
      </div>
    </Layout>
  );
}

export default function VehiclePage() {
  const { slug } = useParams();
  const v = getVehicle(slug || "");
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!v) return;
    document.title = `${v.name} (${v.year}) — Jalandhar Car Collection`;
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = "vehicle-jsonld";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Car",
      name: v.name,
      brand: { "@type": "Brand", name: v.brand },
      model: v.model,
      vehicleModelDate: String(v.year),
      mileageFromOdometer: { "@type": "QuantitativeValue", value: v.mileage, unitCode: "KMT" },
      fuelType: v.fuel,
      vehicleTransmission: v.transmission,
      color: v.color,
      offers: {
        "@type": "Offer",
        price: Math.round(v.price * 100000),
        priceCurrency: "INR",
        availability: v.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      },
    });
    document.getElementById("vehicle-jsonld")?.remove();
    document.head.appendChild(ld);
    return () => {
      document.getElementById("vehicle-jsonld")?.remove();
      document.title = "Jalandhar Car Collection — Premium Pre-Owned Cars";
    };
  }, [v]);

  if (!v) return <NotFound />;
  const similar = similarVehicles(v);

  const quickSpecs = [
    { icon: Calendar, label: "Year", value: String(v.year) },
    { icon: Gauge, label: "KM Driven", value: formatKm(v.mileage) },
    { icon: Fuel, label: "Fuel", value: v.fuel },
    { icon: Settings2, label: "Transmission", value: v.transmission },
    { icon: Users, label: "Seating", value: `${v.seating} Seater` },
    { icon: Cog, label: "Mileage", value: v.kmpl },
  ];

  const regDetails = [
    ["Registration No.", v.regNumber],
    ["Registration Date", v.regDate],
    ["Registration State", v.regState],
    ["Vehicle Class", v.vehicleClass],
    ["RC Status", v.rcStatus],
    ["Ownership", v.ownership],
    ["Insurance", v.insurance],
    ["Color", v.color],
  ];

  const specs = [
    ["Engine Model", v.engineModel],
    ["Engine Capacity", v.engineCapacity],
    ["Max Power", v.power],
    ["Max Torque", v.torque],
    ["Fuel Type", v.fuel],
    ["Transmission", v.transmission],
    ["Mileage", v.kmpl],
    ["Seating Capacity", `${v.seating} Persons`],
    ["Ground Clearance", v.groundClearance],
    ["Wheelbase", v.wheelbase],
  ];

  const waLink = `https://wa.me/${DEALER_WHATSAPP.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    `Hi, I'm interested in the ${v.name} (${v.year}) listed for ${formatPrice(v.price)}.`,
  )}`;

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6">
        <Link href="/inventory" className="inline-flex items-center gap-1.5 text-sm font-500 text-muted hover:text-accent">
          <ArrowLeft className="h-4 w-4" /> Back to Inventory
        </Link>

        <div className="mt-5 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Gallery */}
          <div>
            <div
              className="relative cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-paper-2"
              onClick={() => setZoom(true)}
            >
              <img src={v.images[active]} alt={v.name} className="aspect-[4/3] w-full object-cover" />
              {v.available && (
                <span className="badge-available absolute left-4 top-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> Available
                </span>
              )}
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {v.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`overflow-hidden rounded-xl border-2 ${
                    active === i ? "border-accent" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="aspect-[4/3] w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info + inquiry */}
          <div>
            <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-600 text-accent">
              {v.type} · {v.brand}
            </span>
            <h1 className="display mt-3 text-3xl sm:text-4xl">{v.name}</h1>
            <p className="mt-1 text-muted">{v.variant} · {v.year} · {v.ownership}</p>

            <p className="mt-5 font-display text-4xl font-700 text-accent">{formatPrice(v.price)}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-paper-2 p-4 sm:grid-cols-3">
              {quickSpecs.map((s) => (
                <div key={s.label} className="flex items-center gap-2.5">
                  <s.icon className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-[0.7rem] text-muted">{s.label}</p>
                    <p className="text-sm font-600 text-ink">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Inquiry */}
            <div className="mt-6 rounded-2xl border border-line p-5">
              <h3 className="font-display text-lg font-700 text-ink">Interested in this car?</h3>
              {sent ? (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-success-bg p-4 text-success">
                  <Check className="h-5 w-5" />
                  <span className="text-sm font-600">Thank you! Our team will contact you shortly.</span>
                </div>
              ) : (
                <form
                  className="mt-4 space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <input required placeholder="Your name" className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-accent" />
                  <input required type="tel" placeholder="Phone number" className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-accent" />
                  <textarea
                    rows={2}
                    defaultValue={`I'm interested in the ${v.name} (${v.year}).`}
                    className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-accent"
                  />
                  <button type="submit" className="btn btn-primary w-full">
                    <CalendarCheck className="h-4 w-4" /> Send Inquiry / Book Test Drive
                  </button>
                </form>
              )}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a href={`tel:${DEALER_PHONE.replace(/\s/g, "")}`} className="btn btn-outline">
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a href={waLink} className="btn bg-[#25D366] text-white hover:opacity-90">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-success" /> Inspected & verified · Transparent records
              </p>
            </div>
          </div>
        </div>

        {/* Registration details */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-line p-6">
            <h2 className="heading text-xl">Registration Details</h2>
            <dl className="mt-4 divide-y divide-line">
              {regDetails.map(([k, val]) => (
                <div key={k} className="flex justify-between py-2.5 text-sm">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-600 text-ink text-right">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl border border-line p-6">
            <h2 className="heading text-xl">Specifications</h2>
            <dl className="mt-4 divide-y divide-line">
              {specs.map(([k, val]) => (
                <div key={k} className="flex justify-between py-2.5 text-sm">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-600 text-ink text-right">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Description */}
        <div className="mt-8 rounded-2xl border border-line p-6">
          <h2 className="heading text-xl">Overview</h2>
          <p className="mt-3 leading-relaxed text-ink-soft">{v.description}</p>
        </div>

        {/* Features */}
        <div className="mt-8">
          <h2 className="heading text-xl">Features & Highlights</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {v.features.map((f) => (
              <div key={f} className="flex items-center gap-2 rounded-xl border border-line bg-paper-2 px-3.5 py-2.5 text-sm text-ink-soft">
                <Check className="h-4 w-4 shrink-0 text-success" /> {f}
              </div>
            ))}
          </div>
        </div>

        {/* Similar */}
        {similar.length > 0 && (
          <div className="mt-14">
            <h2 className="display text-2xl sm:text-3xl">Similar Vehicles</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((s) => (
                <VehicleCard key={s.slug} v={s} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Zoom modal */}
      {zoom && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/90 p-4" onClick={() => setZoom(false)}>
          <button className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white">
            <X className="h-5 w-5" />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={v.images[active]}
            alt={v.name}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </Layout>
  );
}

import { Link } from "wouter";
import { Fuel, Gauge, Calendar, Settings2, MapPin } from "lucide-react";
import type { Vehicle } from "../lib/data";

export function formatPrice(lakhs: number) {
  return `₹${lakhs.toFixed(2)} L`;
}

export function formatKm(km: number) {
  return `${km.toLocaleString("en-IN")} km`;
}

export function VehicleCard({ v }: { v: Vehicle }) {
  return (
    <Link
      href={`/inventory/${v.slug}`}
      className="card-hover group block overflow-hidden rounded-2xl border border-line bg-white"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
        <img
          src={v.images[0]}
          alt={v.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          {v.available && (
            <span className="badge-available">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Available
            </span>
          )}
        </div>
        <span className="absolute right-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-600 text-white">
          {v.type}
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-[1.02rem] font-600 leading-tight text-ink truncate">
              {v.name}
            </h3>
            <p className="mt-0.5 text-xs text-muted">{v.variant} · {v.brand}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-display text-[1.05rem] font-700 text-accent">{formatPrice(v.price)}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-y-2.5 border-t border-line pt-4 text-[0.8rem] text-ink-soft">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-muted" /> {v.year}
          </span>
          <span className="flex items-center gap-1.5">
            <Gauge className="h-3.5 w-3.5 text-muted" /> {formatKm(v.mileage)}
          </span>
          <span className="flex items-center gap-1.5">
            <Fuel className="h-3.5 w-3.5 text-muted" /> {v.fuel}
          </span>
          <span className="flex items-center gap-1.5">
            <Settings2 className="h-3.5 w-3.5 text-muted" /> {v.transmission}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5" /> {v.ownership} · {v.regState}
        </div>
      </div>
    </Link>
  );
}

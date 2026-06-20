import { useMemo, useState, useEffect } from "react";
import { useSearch } from "wouter";
import { Search, SlidersHorizontal, X, ArrowUpDown } from "lucide-react";
import { Layout } from "../components/layout";
import { VehicleCard } from "../components/vehicle-card";
import {
  vehicles,
  brands,
  vehicleTypes,
  fuels,
  transmissions,
  colors,
  ownerships,
  regStates,
  type Vehicle,
} from "../lib/data";

const PRICE_MIN = 0;
const PRICE_MAX = 40;
const YEAR_MIN = 2015;
const YEAR_MAX = 2024;

type Sort = "newest" | "price-asc" | "price-desc" | "km-asc";

function CheckGroup<T extends string>({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: T[];
  selected: T[];
  onToggle: (v: T) => void;
}) {
  return (
    <div className="border-b border-line py-4">
      <h4 className="font-display text-sm font-600 text-ink">{title}</h4>
      <div className="mt-3 space-y-2">
        {options.map((o) => (
          <label key={o} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft">
            <input
              type="checkbox"
              checked={selected.includes(o)}
              onChange={() => onToggle(o)}
              className="h-4 w-4 rounded border-line accent-accent"
            />
            {o}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function Inventory() {
  const searchStr = useSearch();
  const [query, setQuery] = useState("");
  const [selBrands, setSelBrands] = useState<string[]>([]);
  const [selTypes, setSelTypes] = useState<string[]>([]);
  const [selFuels, setSelFuels] = useState<string[]>([]);
  const [selTrans, setSelTrans] = useState<string[]>([]);
  const [selColors, setSelColors] = useState<string[]>([]);
  const [selOwners, setSelOwners] = useState<string[]>([]);
  const [selStates, setSelStates] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [minYear, setMinYear] = useState(YEAR_MIN);
  const [sort, setSort] = useState<Sort>("newest");
  const [drawer, setDrawer] = useState(false);

  // read ?brand= from URL on mount / change
  useEffect(() => {
    const params = new URLSearchParams(searchStr);
    const b = params.get("brand");
    if (b && brands.includes(b as any)) setSelBrands([b]);
  }, [searchStr]);

  const toggle =
    (setter: React.Dispatch<React.SetStateAction<string[]>>) => (v: string) =>
      setter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));

  const filtered = useMemo(() => {
    let list = vehicles.filter((v) => {
      if (query) {
        const q = query.toLowerCase();
        if (!`${v.name} ${v.brand} ${v.model} ${v.variant}`.toLowerCase().includes(q))
          return false;
      }
      if (selBrands.length && !selBrands.includes(v.brand)) return false;
      if (selTypes.length && !selTypes.includes(v.type)) return false;
      if (selFuels.length && !selFuels.includes(v.fuel)) return false;
      if (selTrans.length && !selTrans.includes(v.transmission)) return false;
      if (selColors.length && !selColors.includes(v.color)) return false;
      if (selOwners.length && !selOwners.includes(v.ownership)) return false;
      if (selStates.length && !selStates.includes(v.regState)) return false;
      if (v.price > maxPrice) return false;
      if (v.year < minYear) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "km-asc") return a.mileage - b.mileage;
      return b.year - a.year;
    });
    return list;
  }, [
    query, selBrands, selTypes, selFuels, selTrans, selColors,
    selOwners, selStates, maxPrice, minYear, sort,
  ]);

  const activeCount =
    selBrands.length + selTypes.length + selFuels.length + selTrans.length +
    selColors.length + selOwners.length + selStates.length +
    (maxPrice < PRICE_MAX ? 1 : 0) + (minYear > YEAR_MIN ? 1 : 0);

  const clearAll = () => {
    setSelBrands([]); setSelTypes([]); setSelFuels([]); setSelTrans([]);
    setSelColors([]); setSelOwners([]); setSelStates([]);
    setMaxPrice(PRICE_MAX); setMinYear(YEAR_MIN); setQuery("");
  };

  const FilterPanel = (
    <div>
      <div className="flex items-center justify-between pb-2">
        <h3 className="font-display text-base font-700 text-ink">Filters</h3>
        {activeCount > 0 && (
          <button onClick={clearAll} className="text-xs font-600 text-accent">
            Clear all
          </button>
        )}
      </div>

      <div className="border-b border-line py-4">
        <h4 className="font-display text-sm font-600 text-ink">
          Max Price: ₹{maxPrice.toFixed(0)} L
        </h4>
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={1}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-accent"
        />
        <div className="flex justify-between text-xs text-muted">
          <span>₹0 L</span>
          <span>₹{PRICE_MAX} L+</span>
        </div>
      </div>

      <div className="border-b border-line py-4">
        <h4 className="font-display text-sm font-600 text-ink">
          From Year: {minYear}
        </h4>
        <input
          type="range"
          min={YEAR_MIN}
          max={YEAR_MAX}
          step={1}
          value={minYear}
          onChange={(e) => setMinYear(Number(e.target.value))}
          className="mt-3 w-full accent-accent"
        />
        <div className="flex justify-between text-xs text-muted">
          <span>{YEAR_MIN}</span>
          <span>{YEAR_MAX}</span>
        </div>
      </div>

      <CheckGroup title="Brand" options={brands} selected={selBrands} onToggle={toggle(setSelBrands)} />
      <CheckGroup title="Body Type" options={vehicleTypes} selected={selTypes} onToggle={toggle(setSelTypes)} />
      <CheckGroup title="Fuel" options={fuels} selected={selFuels} onToggle={toggle(setSelFuels)} />
      <CheckGroup title="Transmission" options={transmissions} selected={selTrans} onToggle={toggle(setSelTrans)} />
      <CheckGroup title="Color" options={colors} selected={selColors} onToggle={toggle(setSelColors)} />
      <CheckGroup title="Ownership" options={ownerships} selected={selOwners} onToggle={toggle(setSelOwners)} />
      <CheckGroup title="Registration State" options={regStates} selected={selStates} onToggle={toggle(setSelStates)} />
    </div>
  );

  return (
    <Layout>
      <section className="border-b border-line bg-paper-2">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
          <h1 className="display text-3xl sm:text-4xl">Our Inventory</h1>
          <p className="mt-2 text-ink-soft">
            {filtered.length} verified pre-owned {filtered.length === 1 ? "car" : "cars"} available
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-8">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2 no-scrollbar">
              {FilterPanel}
            </div>
          </aside>

          {/* Main */}
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name, brand or model..."
                  className="w-full rounded-xl border border-line bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-accent"
                />
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as Sort)}
                    className="appearance-none rounded-xl border border-line bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-accent"
                  >
                    <option value="newest">Newest First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="km-asc">Lowest KM</option>
                  </select>
                </div>
                <button
                  onClick={() => setDrawer(true)}
                  className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-600 lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeCount > 0 && (
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-xs text-white">
                      {activeCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-16 rounded-2xl border border-dashed border-line py-20 text-center">
                <p className="font-display text-lg font-600 text-ink">No cars match your filters</p>
                <button onClick={clearAll} className="btn btn-primary mt-4">
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((v: Vehicle) => (
                  <VehicleCard key={v.slug} v={v} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setDrawer(false)} />
          <div className="absolute left-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-5">
            <div className="flex items-center justify-between pb-2">
              <span className="font-display text-lg font-700 text-ink">Filters</span>
              <button onClick={() => setDrawer(false)} className="grid h-9 w-9 place-items-center rounded-lg">
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
            <button onClick={() => setDrawer(false)} className="btn btn-primary mt-5 w-full">
              Show {filtered.length} cars
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

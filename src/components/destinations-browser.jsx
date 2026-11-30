"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Star,
  Search,
  X,
  RotateCcw,
} from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const priceRanges = {
  "under-10000": { label: "Under $10,000", min: 0, max: 10000 },
  "10000-15000": { label: "$10,000 - $15,000", min: 10000, max: 15000 },
  "15000-20000": { label: "$15,000 - $20,000", min: 15000, max: 20000 },
  "over-20000": { label: "Over $20,000", min: 20000, max: Infinity },
};

const sortOptions = {
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  "name-asc": "Name: A-Z",
  "date-asc": "Departure: Soonest",
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? currency.format(value) : `$${price}`;
}

const filterTriggerClassName =
  "h-11 w-full justify-between rounded-none border-0 border-border bg-transparent px-4 text-[13px] text-neutral-900 shadow-none data-[size=default]:h-11 focus-visible:border-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#17b6d4]/40 data-placeholder:text-[11px] data-placeholder:font-medium data-placeholder:tracking-[0.08em] data-placeholder:text-neutral-500 [&_svg]:text-neutral-400";

export default function DestinationsBrowser({ destinations = [] }) {
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState(null);
  const [priceRange, setPriceRange] = useState(null);
  const [sortBy, setSortBy] = useState(null);

  // Sync initial query params from URL (e.g., from home banner search)
  useEffect(() => {
    const urlSearch = searchParams.get("search");
    const urlCategory = searchParams.get("category");
    const urlBudget = searchParams.get("budget");

    if (urlSearch) setSearchQuery(urlSearch);
    if (urlCategory) setCategory(urlCategory);
    if (urlBudget && priceRanges[urlBudget]) setPriceRange(urlBudget);
  }, [searchParams]);

  const categories = [
    ...new Set(destinations.map((destination) => destination.category)),
  ].filter(Boolean);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || category || priceRange || sortBy,
  );

  const resetFilters = () => {
    setSearchQuery("");
    setCategory(null);
    setPriceRange(null);
    setSortBy(null);
  };

  const visibleDestinations = destinations
    .filter((destination) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const name = (destination.destinationName || destination["destination-name"] || "").toLowerCase();
      const country = (destination.country || "").toLowerCase();
      const desc = (destination.description || "").toLowerCase();
      const cat = (destination.category || "").toLowerCase();
      return (
        name.includes(q) ||
        country.includes(q) ||
        desc.includes(q) ||
        cat.includes(q)
      );
    })
    .filter((destination) =>
      category ? destination.category === category : true,
    )
    .filter((destination) => {
      if (!priceRange) return true;
      const { min, max } = priceRanges[priceRange];
      const price = Number(destination.price);
      return price >= min && price < max;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return Number(a.price) - Number(b.price);
      if (sortBy === "price-desc") return Number(b.price) - Number(a.price);
      if (sortBy === "name-asc") {
        const nameA = a.destinationName || a["destination-name"] || "";
        const nameB = b.destinationName || b["destination-name"] || "";
        return nameA.localeCompare(nameB);
      }
      if (sortBy === "date-asc") {
        const dateA = a.departureDate || a["departure-date"] || "";
        const dateB = b.departureDate || b["departure-date"] || "";
        return dateA.localeCompare(dateB);
      }
      return 0;
    });

  return (
    <main className="flex-1 bg-white">
      <div className="mx-auto w-full max-w-[1050px] px-4 py-8 sm:px-6 sm:py-12">
        {/* Header */}
        <div className="text-center sm:text-left">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-neutral-900 sm:text-4xl lg:text-[42px]">
            Explore All Destinations
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Find your perfect travel experience from our curated collection
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 space-y-3">
          {/* Search bar input */}
          <div className="relative flex w-full items-center rounded-[3px] border border-border bg-[#fbfbfb] px-3 transition-colors focus-within:border-[#17b6d4] focus-within:bg-white">
            <Search className="size-4 shrink-0 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by destination name, country, or keyword..."
              className="h-11 w-full bg-transparent px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="p-1 text-neutral-400 hover:text-neutral-600"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-1 overflow-hidden rounded-[3px] border border-border bg-white sm:grid-cols-3 sm:divide-x sm:divide-border max-sm:divide-y max-sm:divide-border">
            {/* Category Select */}
            <Select
              value={category ?? "all"}
              onValueChange={(value) =>
                setCategory(value === "all" ? null : value)
              }
            >
              <SelectTrigger
                aria-label="Filter by category"
                className={filterTriggerClassName}
              >
                <SelectValue placeholder="CATEGORY" />
              </SelectTrigger>
              <SelectContent align="start">
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Price Range Select */}
            <Select
              value={priceRange ?? "all"}
              onValueChange={(value) =>
                setPriceRange(value === "all" ? null : value)
              }
            >
              <SelectTrigger
                aria-label="Filter by price range"
                className={filterTriggerClassName}
              >
                <SelectValue placeholder="PRICE RANGE" />
              </SelectTrigger>
              <SelectContent align="start">
                <SelectItem value="all">All Prices</SelectItem>
                {Object.entries(priceRanges).map(([value, range]) => (
                  <SelectItem key={value} value={value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort Select */}
            <Select
              value={sortBy ?? "default"}
              onValueChange={(val) => setSortBy(val === "default" ? null : val)}
            >
              <SelectTrigger
                aria-label="Sort destinations"
                className={filterTriggerClassName}
              >
                <SelectValue placeholder="SORT BY" />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="default">Default Sorting</SelectItem>
                {Object.entries(sortOptions).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results summary and Reset Filter Button */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-neutral-500 sm:text-sm">
            Showing{" "}
            <span className="font-semibold text-neutral-800">
              {visibleDestinations.length}
            </span>{" "}
            {visibleDestinations.length === 1 ? "destination" : "destinations"}
          </p>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="h-8 gap-1.5 text-xs text-[#0f9fb9] hover:bg-[#17b6d4]/10 hover:text-[#17b6d4]"
            >
              <RotateCcw className="size-3.5" />
              Reset all filters
            </Button>
          )}
        </div>

        {/* Destinations Grid */}
        {visibleDestinations.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDestinations.map((destination) => {
              const id = destination._id;
              const name = destination.destinationName || destination["destination-name"] || "Destination";
              return (
                <article
                  key={id}
                  className="group flex flex-col overflow-hidden rounded-[4px] border border-neutral-100 bg-white transition-all duration-300 hover:border-neutral-200 hover:shadow-md"
                >
                  <Link
                    href={`/destinations/${id}`}
                    className="relative block aspect-[16/10] overflow-hidden bg-neutral-100"
                  >
                    {destination.imageUrl ? (
                      <Image
                        src={destination.imageUrl}
                        alt={name}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center text-neutral-400">
                        <MapPin className="size-8" strokeWidth={1.5} />
                      </div>
                    )}
                    <span className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-sm bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-neutral-900 shadow-sm backdrop-blur-xs">
                      {destination.rating ?? 4.8}
                      <Star className="size-3 fill-amber-400 text-amber-400" />
                    </span>
                    {destination.category && (
                      <span className="absolute bottom-2.5 left-2.5 rounded-sm bg-black/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-xs">
                        {destination.category}
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-4">
                    <p className="flex items-center gap-1 text-[11px] font-medium text-neutral-500">
                      <MapPin className="size-3.5 shrink-0 text-[#17b6d4]" strokeWidth={1.8} />
                      {destination.country || "Worldwide"}
                    </p>

                    <div className="mt-1.5 flex items-start justify-between gap-3">
                      <h2 className="text-[15px] font-semibold leading-snug text-neutral-900">
                        <Link
                          href={`/destinations/${id}`}
                          className="transition-colors hover:text-[#17b6d4]"
                        >
                          {name}
                        </Link>
                      </h2>
                      <p className="shrink-0 text-right text-sm font-semibold text-neutral-900">
                        {formatPrice(destination.price)}
                        <span className="block text-[10px] font-normal text-neutral-400">
                          /person
                        </span>
                      </p>
                    </div>

                    <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-neutral-500">
                      <CalendarDays
                        className="size-3.5 shrink-0"
                        strokeWidth={1.7}
                      />
                      {destination.duration || "Flexible Duration"}
                    </p>

                    <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
                      <span className="text-[11px] text-neutral-400">
                        {destination.departureDate ? `Departs: ${destination.departureDate}` : "Instant Booking"}
                      </span>
                      <Link
                        href={`/destinations/${id}`}
                        className="inline-flex items-center gap-1 rounded-sm bg-[#17b6d4]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0f9fb9] transition-colors hover:bg-[#17b6d4] hover:text-white"
                      >
                        Book Now
                        <ArrowUpRight className="size-3.5" strokeWidth={2.2} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="my-14 flex flex-col items-center justify-center rounded-lg border border-dashed border-neutral-200 py-16 px-4 text-center">
            <Search className="size-10 text-neutral-300" strokeWidth={1.5} />
            <h2 className="mt-3 font-serif text-lg text-neutral-800">No destinations found</h2>
            <p className="mt-1 max-w-sm text-xs text-neutral-500">
              No packages match your current search and filter criteria. Try adjusting your query or reset the filters.
            </p>
            {hasActiveFilters && (
              <Button
                type="button"
                onClick={resetFilters}
                className="mt-4 gap-1.5 bg-[#17b6d4] text-xs font-semibold text-white hover:bg-[#14a2bd]"
              >
                <RotateCcw className="size-3.5" />
                Clear All Filters
              </Button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

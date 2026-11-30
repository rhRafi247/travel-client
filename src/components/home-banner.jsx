"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, MapPin, Tag, DollarSign, Calendar } from "lucide-react";

export default function HomeBanner() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [budget, setBudget] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.set("search", location.trim());
    if (category) params.set("category", category);
    if (budget) params.set("budget", budget);

    const query = params.toString();
    router.push(query ? `/destinations?${query}` : "/destinations");
  };

  return (
    <section className="relative isolate flex min-h-[580px] w-full flex-col justify-between overflow-hidden bg-neutral-950 sm:min-h-[620px] lg:aspect-[1050/490] lg:min-h-0">
      <Image
        src="/image/Banner.png"
        alt="A coastal village overlooking a turquoise bay"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/70" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-1 flex-col items-center justify-center px-4 pt-16 pb-36 text-center sm:px-6 sm:pb-32 sm:pt-20 lg:pb-28">
        <span className="mb-3 inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
          Explore The World
        </span>

        <h1 className="font-serif text-[clamp(32px,7vw,64px)] font-normal leading-[1.08] tracking-[-0.02em] text-white">
          <span className="block">Discover Your</span>
          <span className="block">Next Adventure</span>
        </h1>

        <p className="mt-4 max-w-[520px] text-[13px] leading-relaxed text-white/90 sm:text-[15px]">
          Explore breathtaking destinations and create unforgettable memories
          with our curated travel experiences.
        </p>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/destinations"
            className="inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-sm bg-[#17b6d4] px-7 text-[11px] font-semibold uppercase tracking-[0.08em] text-white shadow-lg transition-colors hover:bg-[#0fa2bd] sm:w-auto"
          >
            Explore Now
            <ArrowRight className="size-4" strokeWidth={2} />
          </Link>
          <Link
            href="/destinations"
            className="inline-flex h-11 w-full items-center justify-center rounded-sm border border-white/40 bg-white/10 px-7 text-[11px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:w-auto"
          >
            View Destinations
          </Link>
        </div>
      </div>

      {/* Floating Interactive Search Bar */}
      <div className="relative z-20 w-full border-t border-white/20 bg-neutral-900/85 backdrop-blur-lg sm:bg-white/25">
        <form
          onSubmit={handleSearch}
          className="mx-auto grid w-full max-w-[1100px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_140px]"
        >
          {/* Location / Search query */}
          <div className="flex h-14 items-center border-b border-white/15 px-4 sm:border-r lg:border-b-0">
            <MapPin className="mr-2.5 size-4 shrink-0 text-[#17b6d4]" />
            <div className="flex flex-1 flex-col">
              <label
                htmlFor="banner-location"
                className="text-[10px] font-semibold uppercase tracking-wider text-white/80"
              >
                Destination
              </label>
              <input
                id="banner-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Where to? (e.g. Bali, Paris)"
                className="w-full bg-transparent text-[13px] text-white placeholder-white/50 outline-none"
              />
            </div>
          </div>

          {/* Category */}
          <div className="flex h-14 items-center border-b border-white/15 px-4 lg:border-b-0 lg:border-r">
            <Tag className="mr-2.5 size-4 shrink-0 text-[#17b6d4]" />
            <div className="flex flex-1 flex-col">
              <label
                htmlFor="banner-category"
                className="text-[10px] font-semibold uppercase tracking-wider text-white/80"
              >
                Category
              </label>
              <select
                id="banner-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-[13px] text-white outline-none [&>option]:bg-neutral-900 [&>option]:text-white"
              >
                <option value="">All Categories</option>
                <option value="Beach">Beach</option>
                <option value="Mountain">Mountain</option>
                <option value="City">City</option>
                <option value="Adventure">Adventure</option>
                <option value="Cultural">Cultural</option>
                <option value="Desert">Desert</option>
                <option value="Island">Island</option>
              </select>
            </div>
          </div>

          {/* Budget */}
          <div className="flex h-14 items-center border-b border-white/15 px-4 sm:border-b-0 sm:border-r">
            <DollarSign className="mr-2.5 size-4 shrink-0 text-[#17b6d4]" />
            <div className="flex flex-1 flex-col">
              <label
                htmlFor="banner-budget"
                className="text-[10px] font-semibold uppercase tracking-wider text-white/80"
              >
                Budget
              </label>
              <select
                id="banner-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-[13px] text-white outline-none [&>option]:bg-neutral-900 [&>option]:text-white"
              >
                <option value="">Any Budget</option>
                <option value="under-10000">Under $10,000</option>
                <option value="10000-15000">$10,000 - $15,000</option>
                <option value="15000-20000">$15,000 - $20,000</option>
                <option value="over-20000">Over $20,000</option>
              </select>
            </div>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="flex h-12 w-full items-center justify-center gap-2 bg-[#17b6d4] text-[13px] font-semibold text-white transition-colors hover:bg-[#0fa2bd] sm:col-span-2 lg:col-span-1 lg:h-14"
          >
            <Search className="size-4" strokeWidth={2.2} />
            Search
          </button>
        </form>
      </div>
    </section>
  );
}

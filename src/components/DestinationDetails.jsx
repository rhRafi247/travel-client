"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Star,
  Trash2,
  AlertCircle,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { DialogPage } from "./DialogPage";
import { Input } from "./ui/input";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

const categoryHighlights = {
  Beach: [
    "Beachfront accommodation",
    "Snorkeling excursion",
    "Sunset cruise experience",
  ],
  Mountain: [
    "Mountain-view accommodation",
    "Guided hiking trail",
    "Scenic cable car ride",
  ],
  City: ["Central hotel stay", "Guided city tour", "Museum entry passes"],
  Adventure: [
    "Guided adventure activity",
    "Safety equipment included",
    "Expert local guide",
  ],
  Cultural: [
    "Cultural heritage tour",
    "Traditional performance",
    "Local craft workshop",
  ],
  Desert: [
    "Desert camp accommodation",
    "Camel safari experience",
    "Stargazing session",
  ],
  Island: [
    "Island resort stay",
    "Boat island-hopping tour",
    "Snorkeling excursion",
  ],
};

const sharedHighlights = [
  "Daily breakfast included",
  "Airport transfers",
  "Free time to explore",
];

const bookingPerks = [
  "Free cancellation up to 7 days",
  "Travel insurance included",
  "24/7 customer support",
];

function formatPrice(price) {
  const value = Number(price);
  if (!Number.isFinite(value)) return `$${price}`;

  return `$${value.toLocaleString("en-US", {
    maximumFractionDigits: 0,
    useGrouping: false,
  })}`;
}

function formatDuration(duration) {
  if (!duration) return "";

  const text = String(duration);
  if (/night/i.test(text)) return text;

  const match = text.match(/(\d+)\s*day/i);
  if (match) {
    const days = Number(match[1]);
    if (days > 1) return `${days} Days / ${days - 1} Nights`;
  }

  return text;
}

export default function DestinationDetails({ destinationDetails }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const email = session?.user?.email;

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    _id: id,
    destinationName,
    country,
    category,
    price,
    duration,
    departureDate,
    imageUrl,
    description,
  } = destinationDetails;

  const name = destinationName || "Untitled destination";
  const rating = destinationDetails.rating ?? 4.9;
  const reviewCount = destinationDetails.reviewCount ?? 234;

  const highlights =
    Array.isArray(destinationDetails.highlights) &&
    destinationDetails.highlights.length > 0
      ? destinationDetails.highlights
      : [
          ...(categoryHighlights[category] ?? [
            "Handpicked accommodation",
            "Guided sightseeing tour",
            "Local experiences",
          ]),
          ...sharedHighlights,
        ];

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    setIsDeleting(true);
    try {
      const { data: jwtData } = await authClient.token();
      const token = jwtData?.token;

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/destination/${id}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to delete destination. Please check permissions.");
      }

      router.replace("/destinations");
      router.refresh();
    } catch (err) {
      alert(err.message || "Failed to delete destination");
      setIsDeleting(false);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingError("");

    if (!session?.user) {
      router.push(`/signin?redirect=/destinations/${id}`);
      return;
    }

    const form = e.currentTarget;
    const arrivalDate = form.date?.value;

    if (!arrivalDate) {
      setBookingError("Please select an arrival date.");
      return;
    }

    setBookingLoading(true);

    try {
      const { data: jwtData } = await authClient.token();
      const token = jwtData?.token;

      const bookingData = {
        destinationId: id,
        destinationName: name,
        imageUrl: imageUrl || "",
        arrivalDate,
        price,
        email,
        status: "confirmed",
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/booking`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(bookingData),
      });

      if (!res.ok) {
        throw new Error("Unable to complete booking. Please try again.");
      }

      setBookingSuccess(true);
      setTimeout(() => {
        router.push("/booking-list");
        router.refresh();
      }, 1500);
    } catch (err) {
      setBookingError(err.message || "Something went wrong.");
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <main className="flex-1 bg-white">
      <div className="mx-auto w-full max-w-[950px] px-4 py-6 sm:px-6 sm:py-8 pb-16">
        {/* Navigation & Actions Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-neutral-600 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
            Back to Destinations
          </Link>

          <div className="flex items-center gap-2">
            <DialogPage destination={destinationDetails} />

            <Button
              onClick={handleDelete}
              disabled={isDeleting}
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 rounded-[4px] border-red-200 bg-white px-3 text-[12px] font-semibold text-red-600 shadow-none hover:bg-red-50 hover:text-red-700"
            >
              {isDeleting ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Trash2 className="size-3.5" strokeWidth={1.8} />
              )}
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-md bg-neutral-100 sm:aspect-[21/9]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={name}
              fill
              priority
              sizes="(min-width: 1024px) 950px, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-[12px] text-neutral-400">
              No image available
            </div>
          )}
          {category && (
            <span className="absolute top-4 left-4 rounded-sm bg-black/60 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              {category}
            </span>
          )}
        </div>

        {/* Main Content Layout */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-neutral-500">
              <MapPin className="size-4 shrink-0 text-[#17b6d4]" strokeWidth={1.8} />
              {country}
            </p>

            <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight text-neutral-900 sm:text-4xl">
              {name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-[#0f9fb9]">
                <Star
                  className="size-3.5 fill-amber-400 text-amber-400"
                  strokeWidth={1.5}
                />
                {rating}
              </span>
              <span className="text-neutral-500">({reviewCount} reviews)</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-neutral-200" />
              <span className="inline-flex items-center gap-1.5 text-neutral-600">
                <Clock className="size-3.5 shrink-0 text-neutral-400" strokeWidth={1.8} />
                {formatDuration(duration)}
              </span>
              {departureDate && (
                <>
                  <span aria-hidden="true" className="h-3.5 w-px bg-neutral-200" />
                  <span className="inline-flex items-center gap-1.5 text-neutral-600">
                    <CalendarDays className="size-3.5 shrink-0 text-neutral-400" strokeWidth={1.8} />
                    Departs: {departureDate}
                  </span>
                </>
              )}
            </div>

            <section className="mt-8">
              <h2 className="font-serif text-xl font-normal text-neutral-900">
                Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {description || "Experience the journey of a lifetime with handpicked accommodations and world-class itineraries."}
              </p>
            </section>

            <section className="mt-8">
              <h2 className="font-serif text-xl font-normal text-neutral-900">
                Highlights Included
              </h2>
              <p className="mt-2 text-xs text-neutral-500">
                Discover the best of {name} with these handpicked experiences
                included in your package.
              </p>

              <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-xs leading-normal text-neutral-700"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[#17b6d4]"
                      strokeWidth={2.5}
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Booking Sidebar Card */}
          <aside className="lg:self-start">
            <div className="sticky top-20 rounded-md border border-neutral-200 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                Package Price
              </p>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-3xl font-bold tracking-tight text-[#0f9fb9]">
                  {formatPrice(price)}
                </span>
                <span className="text-xs text-neutral-500">/ person</span>
              </div>

              {bookingSuccess ? (
                <div className="mt-5 rounded-md bg-emerald-50 p-4 text-center">
                  <CheckCircle2 className="mx-auto size-8 text-emerald-600" />
                  <p className="mt-2 text-sm font-semibold text-emerald-900">
                    Booking Confirmed!
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    Redirecting to your bookings list...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="mb-1.5 block text-xs font-medium text-neutral-700"
                    >
                      Departure / Arrival Date
                    </label>
                    <Input
                      id="booking-date"
                      name="date"
                      type="date"
                      defaultValue={departureDate ? String(departureDate).slice(0, 10) : ""}
                      required
                      className="h-10 text-xs"
                    />
                  </div>

                  {bookingError && (
                    <div className="flex items-center gap-1.5 rounded-md bg-red-50 p-2.5 text-xs text-red-600">
                      <AlertCircle className="size-4 shrink-0" />
                      <span>{bookingError}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={bookingLoading}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#17b6d4] text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#14a2bd]"
                  >
                    {bookingLoading ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Processing Booking...
                      </>
                    ) : (
                      <>
                        Book Now
                        <ArrowRight className="size-4" strokeWidth={2} />
                      </>
                    )}
                  </Button>
                </form>
              )}

              <div className="mt-6 border-t border-neutral-100 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  Included with booking:
                </p>
                <ul className="mt-3 space-y-2">
                  {bookingPerks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-2 text-xs text-neutral-600"
                    >
                      <Check
                        className="size-3.5 shrink-0 text-[#17b6d4]"
                        strokeWidth={2.5}
                      />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

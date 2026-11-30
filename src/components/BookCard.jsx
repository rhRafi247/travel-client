'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  CircleCheck,
  CircleX,
  Clock3,
  Eye,
  Hash,
  MapPin,
  TicketX,
  Loader2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

const statusStyles = {
  confirmed: {
    label: "Confirmed",
    icon: CircleCheck,
    className: "border-emerald-100 bg-emerald-50 text-emerald-600",
  },
  pending: {
    label: "Pending",
    icon: Clock3,
    className: "border-amber-100 bg-amber-50 text-amber-600",
  },
  cancelled: {
    label: "Cancelled",
    icon: CircleX,
    className: "border-red-100 bg-red-50 text-red-500",
  },
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return dateFormatter.format(date);
}

function formatPrice(price) {
  if (price === null || price === undefined || price === "") return "—";

  const value = Number(price);
  return Number.isFinite(value) ? `$${value}` : String(price);
}

export default function BookCard({ booking }) {
  const router = useRouter();
  const [cancelling, setCancelling] = useState(false);

  const statusInfo =
    statusStyles[String(booking.status ?? "confirmed").toLowerCase()] ??
    statusStyles.confirmed;
  const StatusIcon = statusInfo.icon;

  const bookingId = booking.bookingId ?? booking._id;
  const name = booking.destinationName || "Untitled destination";
  const departureDate = booking.arrivalDate ?? booking.departureDate;

  const handleDelete = async () => {
    const confirmed = window.confirm(`Are you sure you want to cancel the booking for "${name}"?`);
    if (!confirmed) return;

    setCancelling(true);
    try {
      const token = await getTokenFromClient();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/booking/${booking._id}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`
        }
      });
      const deletedData = await res.json();
      if (deletedData.deletedCount > 0) {
        router.refresh();
      } else {
        alert("Booking could not be cancelled or was already removed.");
      }
    } catch {
      alert("Failed to cancel booking. Please try again.");
    } finally {
      setCancelling(false);
    }
  };

  const destinationHref = booking.destinationId
    ? `/destinations/${booking.destinationId}`
    : "/destinations";

  return (
    <article className="flex flex-col gap-4 rounded-[4px] border border-border bg-white p-4 transition-shadow hover:shadow-sm sm:flex-row">
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[3px] bg-neutral-100 sm:aspect-auto sm:min-h-[130px] sm:w-[215px] sm:self-stretch">
        {booking.imageUrl ? (
          <Image
            src={booking.imageUrl}
            alt={name}
            fill
            sizes="(min-width: 640px) 215px, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-neutral-400">
            <MapPin className="size-6" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <span
          className={`inline-flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusInfo.className}`}
        >
          <StatusIcon className="size-3" strokeWidth={2} />
          {statusInfo.label}
        </span>

        <h2 className="mt-2 font-serif text-[22px] leading-tight font-normal text-neutral-900">
          {name}
        </h2>

        <div className="mt-3 space-y-1.5 text-[12px] text-neutral-500">
          <p className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5 shrink-0" strokeWidth={1.7} />
            Departure: {formatDate(departureDate)}
          </p>
          <p className="flex items-center gap-1.5">
            <Hash className="size-3.5 shrink-0" strokeWidth={1.7} />
            <span className="truncate">
              Booking ID: {bookingId ? String(bookingId) : "—"}
            </span>
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
          <p className="text-[26px] leading-none font-semibold text-[#17b6d4]">
            {formatPrice(booking.price)}
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDelete}
              disabled={cancelling}
              type="button"
              className="inline-flex h-8 items-center gap-1.5 rounded-[3px] border border-red-200 bg-white px-3 text-[12px] font-semibold text-red-500 transition-colors hover:bg-red-50 disabled:opacity-60"
            >
              {cancelling ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <TicketX className="size-3.5" strokeWidth={1.8} />
              )}
              {cancelling ? "Cancelling..." : "Cancel"}
            </button>

            <Link
              href={destinationHref}
              className="inline-flex h-8 items-center gap-1.5 rounded-[3px] bg-[#17b6d4] px-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#14a2bd]"
            >
              <Eye className="size-3.5" strokeWidth={1.8} />
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

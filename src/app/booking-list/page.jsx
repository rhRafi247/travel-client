import Link from "next/link";
import { headers } from "next/headers";
import { TicketX, UserCheck } from "lucide-react";

import { auth } from "@/lib/auth";
import BookCard from "@/components/BookCard";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

export const metadata = {
  title: "My Bookings | Wanderlast",
  description: "Manage and view your upcoming travel plans.",
};

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const userEmail = session?.user?.email;

  let bookingData = [];

  if (userEmail) {
    try {
      const tokent = await getTokenFromServer();

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/booking/${encodeURIComponent(userEmail)}`,
        {
          cache: "no-store",
          headers: {
            authorization: `Bearer ${tokent}`,
          },
        }
      );

      if (res.ok) {
        const data = await res.json();
        bookingData = Array.isArray(data)
          ? data
          : Array.isArray(data?.bookings)
            ? data.bookings
            : [];
      } else {
        console.error(`Failed to load bookings: ${res.status}`);
      }
    } catch (error) {
      console.error("Failed to load bookings", error);
    }
  }

  return (
    <main className="flex-1 bg-white">
      <div className="mx-auto w-full max-w-[850px] px-4 py-8 sm:px-6 sm:py-12 pb-16">
        <h1 className="font-serif text-3xl font-normal tracking-tight text-neutral-900 sm:text-4xl">
          My Bookings
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          Manage and view your upcoming travel plans
        </p>

        {!session?.user ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-dashed border-neutral-200 px-6 py-16 text-center">
            <UserCheck className="size-10 text-neutral-300" strokeWidth={1.5} />
            <h2 className="mt-3 font-serif text-xl text-neutral-900">
              Sign In to View Your Bookings
            </h2>
            <p className="mt-1 max-w-sm text-sm text-neutral-500">
              Please sign in with your account to access your reserved travel itineraries and tickets.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Link
                href="/signin?redirect=/booking-list"
                className="inline-flex h-9 items-center rounded-sm bg-[#17b6d4] px-5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#14a2bd]"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-9 items-center rounded-sm border border-neutral-200 bg-white px-4 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
              >
                Create Account
              </Link>
            </div>
          </div>
        ) : bookingData.length > 0 ? (
          <div className="mt-8 space-y-4">
            {bookingData.map((booking) => (
              <BookCard
                key={booking._id ?? booking.bookingId ?? booking.destinationName}
                booking={booking}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-dashed border-neutral-200 px-6 py-16 text-center">
            <TicketX className="size-10 text-neutral-300" strokeWidth={1.5} />
            <h2 className="mt-3 font-serif text-xl text-neutral-900">
              No bookings yet
            </h2>
            <p className="mt-1 max-w-sm text-sm text-neutral-500">
              Your upcoming trips will show up here once you reserve a destination.
            </p>
            <Link
              href="/destinations"
              className="mt-5 inline-flex h-9 items-center rounded-sm bg-[#17b6d4] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#14a2bd]"
            >
              Explore Destinations
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

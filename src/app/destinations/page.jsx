import { Suspense } from "react";
import DestinationsBrowser from "@/components/destinations-browser";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL ?? "http://localhost:5000";

async function getDestinations() {
  let token = null;

  // লগইন করা থাকলে টোকেন নেবে, না থাকলে এরর না দিয়ে পরের ধাপে যাবে
  try {
    const jwtToken = await auth.api.getToken({
      headers: await headers(),
    });
    token = jwtToken?.token ?? null;
  } catch {
    token = null;
  }

  try {
    const fetchHeaders = {};
    if (token) {
      fetchHeaders.authorization = `Bearer ${token}`;
    }

    const res = await fetch(`${API_URL}/destination`, {
      cache: "no-store",
      headers: fetchHeaders,
    });

    if (!res.ok) return [];

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function Destinations() {
  const destinations = await getDestinations();

  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center py-20 text-sm text-neutral-500">
          Loading destinations...
        </div>
      }
    >
      <DestinationsBrowser destinations={destinations} />
    </Suspense>
  );
}
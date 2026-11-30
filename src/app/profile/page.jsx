"use client";

import Link from "next/link";
import { User, Mail, Calendar, Compass, PlusCircle, BookmarkCheck, LogOut } from "lucide-react";
import { authClient, signOut } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  if (isPending) {
    return (
      <main className="flex flex-1 items-center justify-center bg-neutral-50 py-20 text-sm text-neutral-500">
        Loading profile...
      </main>
    );
  }

  if (!session?.user) {
    return (
      <main className="flex flex-1 items-center justify-center bg-neutral-50 px-4 py-20">
        <div className="w-full max-w-md rounded-lg border border-neutral-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#17b6d4]/10 text-[#17b6d4]">
            <User className="size-6" />
          </div>
          <h1 className="mt-4 font-serif text-2xl text-neutral-900">Sign In Required</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Please sign in to view your traveler profile and managed packages.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/signin?redirect=/profile"
              className="inline-flex h-9 items-center rounded-sm bg-[#17b6d4] px-5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#14a2bd]"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-9 items-center rounded-sm border border-neutral-200 bg-white px-4 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-[#fcfcfc] py-12 px-4 sm:px-6">
      <div className="mx-auto w-full max-w-2xl">
        <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex size-16 items-center justify-center rounded-full bg-[#17b6d4]/15 text-[#0f9fb9] text-2xl font-bold">
              {session.user.name ? session.user.name[0].toUpperCase() : "U"}
            </div>
            <div className="flex-1">
              <h1 className="font-serif text-2xl font-normal text-neutral-900 sm:text-3xl">
                {session.user.name || "Adventurer"}
              </h1>
              <p className="flex items-center justify-center sm:justify-start gap-1.5 mt-1 text-xs text-neutral-500">
                <Mail className="size-3.5" />
                {session.user.email}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="border-red-200 text-xs text-red-600 hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="size-3.5 mr-1.5" />
              Sign Out
            </Button>
          </div>

          <div className="mt-8 border-t border-neutral-100 pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Quick Shortcuts
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Link
                href="/booking-list"
                className="flex items-center gap-3 rounded-md border border-neutral-200 p-4 transition-all hover:border-[#17b6d4] hover:shadow-xs"
              >
                <BookmarkCheck className="size-5 text-[#17b6d4]" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900">My Bookings</p>
                  <p className="text-[11px] text-neutral-500">View your trips</p>
                </div>
              </Link>

              <Link
                href="/destinations"
                className="flex items-center gap-3 rounded-md border border-neutral-200 p-4 transition-all hover:border-[#17b6d4] hover:shadow-xs"
              >
                <Compass className="size-5 text-[#17b6d4]" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Destinations</p>
                  <p className="text-[11px] text-neutral-500">Explore catalog</p>
                </div>
              </Link>

              <Link
                href="/add-destination"
                className="flex items-center gap-3 rounded-md border border-neutral-200 p-4 transition-all hover:border-[#17b6d4] hover:shadow-xs"
              >
                <PlusCircle className="size-5 text-[#17b6d4]" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Add Package</p>
                  <p className="text-[11px] text-neutral-500">Publish destination</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

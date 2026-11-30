import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Wanderlast",
  description: "Terms and conditions for using Wanderlast services.",
};

export default function TermsPage() {
  return (
    <main className="flex-1 bg-white py-12 px-4 sm:px-6">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-neutral-900"
        >
          <ArrowLeft className="size-3.5" />
          Back to Home
        </Link>

        <h1 className="mt-4 font-serif text-3xl font-normal text-neutral-900 sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-neutral-500">Last updated: 2026</p>

        <div className="mt-8 space-y-6 text-xs leading-relaxed text-neutral-600">
          <section>
            <h2 className="text-sm font-semibold text-neutral-900">1. Acceptance of Terms</h2>
            <p className="mt-1">
              By accessing and using Wanderlast, you agree to comply with and be bound by these terms. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-neutral-900">2. Bookings & Reservations</h2>
            <p className="mt-1">
              All bookings made through our platform are subject to availability and confirmation. Prices are quoted per person unless stated otherwise.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-neutral-900">3. Cancellations & Refunds</h2>
            <p className="mt-1">
              Cancellations may be initiated through the "My Bookings" dashboard. Cancellation windows and eligibility vary by individual tour package.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

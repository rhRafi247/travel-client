import Link from "next/link";
import { HelpCircle, Mail, Phone, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Help Center | Wanderlast",
  description: "Get help with your bookings, account, and travel packages.",
};

export default function HelpPage() {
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
          Help Center & FAQs
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          Find answers to frequently asked questions and get in touch with our 24/7 support team.
        </p>

        <div className="mt-8 space-y-6">
          <div className="rounded-md border border-neutral-200 p-5">
            <h3 className="font-semibold text-neutral-900">How do I book a destination?</h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-600">
              Browse our catalog under "Destinations", select any travel package, pick your preferred departure date, and click "Book Now". You can view all confirmed itineraries in "My Bookings".
            </p>
          </div>

          <div className="rounded-md border border-neutral-200 p-5">
            <h3 className="font-semibold text-neutral-900">What is the cancellation policy?</h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-600">
              Most packages include free cancellation up to 7 days before departure. You can cancel your trip directly from your "My Bookings" page with one click.
            </p>
          </div>

          <div className="rounded-md border border-neutral-200 p-5">
            <h3 className="font-semibold text-neutral-900">Need personalized assistance?</h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-600">
              Reach our friendly concierge team anytime via phone or email:
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#0f9fb9]">
              <a href="tel:7869011622" className="flex items-center gap-1.5 hover:underline">
                <Phone className="size-3.5" /> 786 901 1622
              </a>
              <a href="mailto:info@wanderland.com" className="flex items-center gap-1.5 hover:underline">
                <Mail className="size-3.5" /> info@wanderland.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

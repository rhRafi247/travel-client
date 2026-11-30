import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Wanderlast",
  description: "Privacy policy and data protection guidelines at Wanderlast.",
};

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-neutral-500">Last updated: 2026</p>

        <div className="mt-8 space-y-6 text-xs leading-relaxed text-neutral-600">
          <section>
            <h2 className="text-sm font-semibold text-neutral-900">1. Information We Collect</h2>
            <p className="mt-1">
              We collect information you provide directly to us when creating an account, reserving travel packages, or communicating with customer service.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-neutral-900">2. How We Use Information</h2>
            <p className="mt-1">
              Your details are used strictly to coordinate travel accommodations, send confirmation notices, and ensure high-quality service delivery.
            </p>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-neutral-900">3. Security</h2>
            <p className="mt-1">
              We employ industry-standard encryption and safety protocols to protect your credentials and private details.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

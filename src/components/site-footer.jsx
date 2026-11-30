"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Add Destination", href: "/add-destination" },
  { label: "My Bookings", href: "/booking-list" },
  { label: "My Profile", href: "/profile" },
];

const supportLinks = [
  { label: "Help Center", href: "/help" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

const socialLinks = [
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4"
        aria-hidden="true"
      >
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
];

export default function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#0b0b0b] text-white">
      <div className="mx-auto w-full max-w-[1100px] px-5 pb-9 pt-16 md:pt-[70px]">
        <Link href="/" aria-label="Wanderlast home" className="inline-block">
          <Image
            src="/image/Wanderlast-1.png"
            alt="Wanderlast"
            width={542}
            height={80}
            className="h-auto w-[260px] sm:w-[320px] md:w-[400px]"
          />
        </Link>
        <p className="mt-4 text-[14px] text-neutral-300">
          Your gateway to extraordinary travel experiences around the world.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
          <div>
            <h3 className="text-[12px] uppercase tracking-[0.08em] text-white font-semibold">
              Newsletter
            </h3>
            <p className="mt-4 max-w-[230px] text-[11px] leading-[1.5] text-neutral-400">
              Subscribe for exclusive travel deals and inspiration.
            </p>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2 rounded-sm bg-emerald-950/60 border border-emerald-800/50 p-2.5 text-xs text-emerald-300 max-w-[260px]">
                <Check className="size-4 shrink-0 text-emerald-400" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative mt-5 w-full max-w-[260px]">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  required
                  className="h-10 w-full bg-[#2b2b2b] pl-3 pr-11 text-[12px] text-white outline-none placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#17b6d4]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-white transition-colors hover:text-[#17b6d4]"
                >
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>

          <div>
            <h3 className="text-[12px] uppercase tracking-[0.08em] text-white font-semibold">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-neutral-300 transition-colors hover:text-[#17b6d4]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] uppercase tracking-[0.08em] text-white font-semibold">
              Support
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-neutral-300 transition-colors hover:text-[#17b6d4]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] uppercase tracking-[0.08em] text-white font-semibold">
              Contact Us
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href="tel:7869011622"
                  className="text-[13px] text-neutral-300 transition-colors hover:text-[#17b6d4]"
                >
                  786 901 1622
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@wanderland.com"
                  className="text-[13px] text-neutral-300 transition-colors hover:text-[#17b6d4]"
                >
                  info@wanderland.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-neutral-400">
            © 2026 Wanderlast. All rights reserved.
          </p>

          <div className="flex items-center gap-7">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="text-white transition-colors hover:text-[#17b6d4]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

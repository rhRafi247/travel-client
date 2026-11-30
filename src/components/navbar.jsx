"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, User, LogOut, PlusCircle, Compass, Home, BookmarkCheck } from "lucide-react";
import { authClient, signOut } from "@/lib/auth-client";
import { Button } from "./ui/button";

const navLinks = [
  { label: "Home", href: "/", icon: Home },
  { label: "Destinations", href: "/destinations", icon: Compass },
  { label: "Add Destination", href: "/add-destination", icon: PlusCircle },
  { label: "My Bookings", href: "/booking-list", icon: BookmarkCheck },
];

export default function NavBar() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleSignOut = async () => {
    await signOut();
    setMobileMenuOpen(false);
    window.location.href = "/";
  };

  const isLinkActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-100 bg-white/95 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 w-full max-w-[1100px] items-center justify-between px-4 sm:px-6">
        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] font-medium transition-colors hover:text-[#17b6d4] ${
                  active ? "text-[#17b6d4] font-semibold" : "text-neutral-800"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="flex size-10 items-center justify-center rounded-md text-neutral-800 transition-colors hover:bg-neutral-100 md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="size-5" strokeWidth={2} />
          ) : (
            <Menu className="size-5" strokeWidth={2} />
          )}
        </button>

        {/* Brand Logo */}
        <Link
          href="/"
          aria-label="Wanderlast home"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity hover:opacity-90"
        >
          <Image
            src="/image/Wanderlast.png"
            alt="Wanderlast"
            width={162}
            height={24}
            priority
            className="h-5 w-auto sm:h-6"
          />
        </Link>

        {/* User Auth Actions (Desktop) */}
        <div className="flex items-center justify-end gap-3 sm:gap-5">
          {session?.user ? (
            <>
              <div className="hidden items-center gap-2 text-[12px] font-medium text-neutral-900 sm:flex">
                <span className="flex size-7 items-center justify-center rounded-full bg-[#17b6d4]/10 text-[#17b6d4]">
                  <User className="size-3.5" strokeWidth={2} />
                </span>
                <span className="max-w-[120px] truncate">{session.user.name || "My Account"}</span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                className="h-8 border-red-200 text-[12px] font-semibold text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="size-3.5 sm:mr-1" />
                <span className="hidden sm:inline">Sign Out</span>
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/signin"
                className="text-[12px] font-medium text-neutral-800 transition-colors hover:text-[#17b6d4]"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-8 items-center justify-center rounded-md bg-[#17b6d4] px-3.5 text-[12px] font-semibold text-white shadow-sm transition-colors hover:bg-[#14a2bd]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Navigation Drawer / Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-neutral-100 bg-white px-5 py-5 shadow-xl md:hidden">
          {/* User info if logged in */}
          {session?.user && (
            <div className="mb-4 flex items-center gap-3 rounded-lg bg-[#e8f6fb] p-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#17b6d4] text-white">
                <User className="size-4" strokeWidth={2} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-neutral-900">
                  {session.user.name || "Logged in"}
                </p>
                <p className="truncate text-xs text-neutral-500">{session.user.email}</p>
              </div>
            </div>
          )}

          {/* Links list */}
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#17b6d4]/10 text-[#0f9fb9] font-semibold"
                      : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"
                  }`}
                >
                  <Icon className="size-4 shrink-0 text-neutral-500" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Auth actions */}
          <div className="mt-5 border-t border-neutral-100 pt-4">
            {session?.user ? (
              <Button
                type="button"
                variant="outline"
                onClick={handleSignOut}
                className="w-full justify-center gap-2 border-red-200 text-sm font-semibold text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="size-4" />
                Sign Out
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/signin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-md border border-neutral-200 text-center text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-md bg-[#17b6d4] text-center text-sm font-semibold text-white transition-colors hover:bg-[#14a2bd]"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

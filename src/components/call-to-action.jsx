import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="relative isolate flex w-full items-center overflow-hidden bg-neutral-900 py-20 md:py-[74px]">
      <Image
        src="/image/CTA.png"
        alt="Airplane flying over a tropical island"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 text-center text-white">
        <h2 className="font-serif text-[34px] font-normal leading-tight tracking-[-0.01em] sm:text-[40px] lg:text-[45px]">
          Ready To Start Your Journey?
        </h2>
        <p className="mt-4 text-[14px] text-white/90">
          Join thousands of travelers who have discovered the world with us
        </p>

        <Link
          href="/destinations"
          className="mt-7 inline-flex h-10 items-center justify-center gap-6 bg-white px-6 text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-900 transition-colors hover:bg-neutral-100"
        >
          Book Your Trip Today
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}

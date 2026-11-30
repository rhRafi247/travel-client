import { Headphones, Map, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
  },
  {
    icon: Map,
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
  },
];

export default function WhyChooseWanderlust() {
  return (
    <section className="w-full bg-[#e8f6fb] py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1100px] px-5">
        <div className="text-center">
          <h2 className="font-serif text-[34px] font-normal leading-tight tracking-[-0.01em] text-neutral-900 sm:text-[40px] lg:text-[44px]">
            Why Choose Wanderlust
          </h2>
          <p className="mt-3 text-[13px] text-neutral-500">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        <div className="mt-9 grid gap-5 md:mt-10 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="bg-white p-7 md:p-8">
              <Icon
                className="size-8 text-[#17b6d4]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="mt-5 font-serif text-[22px] font-normal leading-none text-neutral-900">
                {title}
              </h3>
              <p className="mt-3 max-w-[260px] text-[12.5px] leading-[1.6] text-neutral-500">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

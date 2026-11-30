import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    quote:
      "\"The Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable.\"",
    name: "Michael Chen",
    location: "Singapore",
    image: "/image/person2.png",
    alt: "Michael Chen",
  },
  {
    quote:
      "\"Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!\"",
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "/image/person1.png",
    alt: "Sarah Johnson",
  },
  {
    quote:
      "\"An Unforgettable Journey From Start To Finish. The Itinerary Was Thoughtfully Crafted And Every Stop Felt Like A Hidden Gem. I Can't Wait To Book My Next Trip!\"",
    name: "Daniel Brooks",
    location: "London, UK",
    image: "/image/person3.jpg",
    alt: "Daniel Brooks",
  },
  {
    quote:
      "\"Everything Was Seamless And Stress-Free. From The Booking Process To The Local Recommendations, The Team Went Above And Beyond. Truly A Five-Star Experience!\"",
    name: "Emily Carter",
    location: "Sydney, Australia",
    image: "/image/person4.jpg",
    alt: "Emily Carter",
  },
];

const arrowClassName =
  "static inset-auto left-auto my-0 size-10 border-neutral-200 bg-transparent text-neutral-400 hover:border-[#17b6d4] hover:bg-transparent hover:text-[#17b6d4] sm:size-11";

export default function WhatTravelersSay() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1100px] px-5">
        <Carousel aria-label="Traveler testimonials">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div>
              <h2 className="font-sans text-[30px] font-normal leading-tight tracking-[-0.02em] text-neutral-900 sm:text-[40px] lg:text-[44px]">
                What Travelers Say
              </h2>
              <p className="mt-2 text-[13px] text-neutral-500">
                Real experiences from our happy travelers
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 sm:gap-6">
              <CarouselPrevious className={arrowClassName} />
              <CarouselNext className={arrowClassName} />
            </div>
          </div>

          <CarouselContent className="-ml-6 mt-9 md:mt-10 lg:-ml-[30px]">
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.name}
                className="pl-6 lg:basis-1/2 lg:pl-[30px]"
              >
                <article className="flex h-full flex-col border border-neutral-200 sm:flex-row">
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 md:p-8">
                    <blockquote className="text-[15px] leading-[1.35] text-neutral-900">
                      {testimonial.quote}
                    </blockquote>
                    <div className="mt-6 flex flex-col">
                      <span className="flex items-center gap-2 text-[13px] text-[#17b6d4]">
                        <span
                          className="h-px w-6 bg-[#17b6d4]"
                          aria-hidden="true"
                        />
                        {testimonial.name}
                      </span>
                      <span className="mt-1 pl-8 text-[11px] text-neutral-500">
                        {testimonial.location}
                      </span>
                    </div>
                  </div>

                  <div className="relative h-56 w-full shrink-0 sm:h-auto sm:w-[155px]">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 155px"
                      className="object-cover"
                    />
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

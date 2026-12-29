"use client";

import { useRef } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";

const photos = [
  {
    src: "https://images.pexels.com/photos/32370968/pexels-photo-32370968.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption: "Inter house sports day",
  },
  {
    src: "https://images.pexels.com/photos/33853776/pexels-photo-33853776.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption: "Cultural day parade",
  },
  {
    src: "https://images.pexels.com/photos/5905922/pexels-photo-5905922.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption: "Annual science fair",
  },
  {
    src: "https://images.pexels.com/photos/7025561/pexels-photo-7025561.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption: "Student art exhibition",
  },
  {
    src: "https://images.pexels.com/photos/8799259/pexels-photo-8799259.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption: "Music recital evening",
  },
  {
    src: "https://images.pexels.com/photos/32815203/pexels-photo-32815203.jpeg?auto=compress&cs=tinysrgb&w=1200",
    caption: "Founder's day",
  },
];

export default function Gallery() {
  const galleryRef = useRef<HTMLDivElement | null>(null);

  const scrollGallery = (direction: "left" | "right") => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const cardWidth =
      gallery.querySelector("div")?.getBoundingClientRect().width ?? 420;
    const gap = 20;
    gallery.scrollBy({
      left: direction === "left" ? -(cardWidth + gap) : cardWidth + gap,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-0 py-20 lg:py-28">
        <div className="px-4 sm:px-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold leading-tight text-foreground">
              School activities and events at Fairview Academy
            </h2>
            <p className="mt-4 text-base leading-7 text-foreground/70">
              Sports days, exhibitions, and the everyday moments in between.
            </p>
          </div>

          <div className="mt-10 flex items-center justify-end gap-3">
            <button
              type="button"
              aria-label="Previous gallery image"
              onClick={() => scrollGallery("left")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all duration-300 hover:scale-105 hover:border-blue hover:text-blue active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
            </button>
            <button
              type="button"
              aria-label="Next gallery image"
              onClick={() => scrollGallery("right")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all duration-300 hover:scale-105 hover:border-blue hover:text-blue active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
            </button>
          </div>
        </div>

        <div
          ref={galleryRef}
          className="mt-8 flex gap-4 overflow-x-auto pb-3 scrollbar-none [&::-webkit-scrollbar]:hidden sm:gap-5 lg:overflow-x-auto lg:pb-4 "
        >
          {photos.map((photo, i) => (
            <Reveal key={photo.caption} variant="scale" delay={Math.min(i, 3) * 90} className="shrink-0">
            <div
              className="group relative h-80 min-w-[84%] overflow-hidden rounded-3xl bg-blue-light shadow-sm sm:min-w-105 lg:h-105 lg:min-w-105"
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy/75 via-navy/10 to-transparent" />
              <p className="absolute bottom-4 left-4 text-base font-medium text-white">
                {photo.caption}
              </p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

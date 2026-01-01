// ✅ Server Component: Testimonial Section (same design language as your other sections)
// Uses react-icons only (no client state)

import Image from "next/image";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const TESTIMONIALS = [
  {
    name: "Ariana Gomez",
    role: "Food Lover",
    text: "The crust is perfectly crispy and the flavors feel super fresh. Delivery was fast and everything arrived hot.",
    rating: 5,
    avatar: "/avatar-1.webp", // replace
  },
  {
    name: "Mahmud Hasan",
    role: "Regular Customer",
    text: "Best pizza in town. The cheese pull is unreal and the portions are generous. Highly recommended!",
    rating: 5,
    avatar: "/avatar-2.webp", // replace
  },
  {
    name: "Sarah Khan",
    role: "Chef",
    text: "Love the balance of toppings and the dough texture. You can tell the ingredients are high quality.",
    rating: 4,
    avatar: "/avatar-3.webp", // replace
  },
];

function Stars({ rating = 5 }) {
  return (
    <div className="flex items-center justify-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar
          key={i}
          className={
            i < rating
              ? "text-[14px] text-amber-500"
              : "text-[14px] text-black/15"
          }
        />
      ))}
    </div>
  );
}

export default function Testimonial() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading style like your “This Goes Great With” section */}
        <div className="text-center">
          <div className="text-xs tracking-[0.25em] text-black/60">
            WHAT PEOPLE SAY
          </div>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-black md:text-4xl">
            Testimonials
          </h2>

          <div className="relative mx-auto mt-6 h-px w-full max-w-4xl bg-black/10">
            <span className="absolute left-1/2 top-1/2 h-[3px] w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8102e]" />
          </div>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="group rounded-2xl border border-black/10 bg-white p-7 shadow-sm transition hover:shadow-md"
            >
              {/* Quote icon */}
              <div className="flex items-start justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/5 text-black/60">
                  <FaQuoteLeft className="text-[16px]" />
                </div>

                <div className="translate-y-1">
                  <Stars rating={t.rating} />
                </div>
              </div>

              {/* Text */}
              <p className="mt-6 text-sm leading-7 text-black/65">{t.text}</p>

              {/* User */}
              <div className="mt-8 flex items-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-black/10">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <div className="text-sm font-semibold text-black">
                    {t.name}
                  </div>
                  <div className="text-xs text-black/55">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom note (optional) */}
        <div className="mt-12 text-center text-sm text-black/55">
          Trusted by pizza lovers for quality, speed, and taste.
        </div>
      </div>
    </section>
  );
}

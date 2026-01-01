"use client";

import { FaShoppingBasket, FaStopwatch, FaUtensils } from "react-icons/fa";
import { GiChefToque } from "react-icons/gi";

const FEATURES = [
  {
    icon: FaShoppingBasket,
    title: "Best Quality",
    desc: "Praesent pulvinar neque pellentesque mattis pretium.",
  },
  {
    icon: FaStopwatch,
    title: "On Time",
    desc: "Praesent pulvinar neque pellentesque mattis pretium.",
  },
  {
    icon: GiChefToque,
    title: "MasterChefs",
    desc: "Praesent pulvinar neque pellentesque mattis pretium.",
  },
  {
    icon: FaUtensils,
    title: "Taste Food",
    desc: "Praesent pulvinar neque pellentesque mattis pretium.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[#f6f3ef] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-14 text-center sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col items-center">
                {/* Icon */}
                <Icon className="mb-6 text-6xl text-black/30" />

                {/* Title */}
                <h3 className="text-lg font-semibold text-black">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-3 max-w-xs text-sm leading-6 text-black/60">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

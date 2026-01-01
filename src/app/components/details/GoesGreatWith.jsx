// ✅ Server Component (no "use client")
import Image from "next/image";
import Link from "next/link";
import { FaLeaf } from "react-icons/fa";

const ITEMS = [
  {
    title: "Hawaii Vegetarian",
    slug: "/pizza/hawaii-vegetarian",
    img: "/pizza-1.webp",
    vegan: true,
    price: { type: "single", value: "£19.90" },
    sale: null,
  },
  {
    title: "Grand Italiano",
    slug: "/pizza/grand-italiano",
    img: "/pizza-2.webp",
    vegan: false,
    price: { type: "sale", old: "£22.90", value: "£19.90" },
    sale: "SALE!",
  },
  {
    title: "Hawaii Vegetarian",
    slug: "/pizza/hawaii-vegetarian-2",
    img: "/pizza-3.webp",
    vegan: true,
    price: { type: "range", value: "£39.80 – £59.90" },
    sale: null,
  },
  {
    title: "Pepperoni Calzone",
    slug: "/pizza/pepperoni-calzone",
    img: "/pizza-4.webp",
    vegan: true,
    price: { type: "single", value: "£24.90" },
    sale: null,
  },
];

function Price({ price }) {
  if (price.type === "sale") {
    return (
      <div className="mt-4 text-sm">
        <span className="mr-2 text-black/35 line-through">{price.old}</span>
        <span className="font-medium text-black">{price.value}</span>
      </div>
    );
  }
  return (
    <div className="mt-4 text-sm font-medium text-black">{price.value}</div>
  );
}

export default function GoesGreatWith() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Title */}
        <div className="text-center">
          <h2 className="text-2xl font-medium tracking-tight text-black md:text-3xl">
            This Goes Great With
          </h2>

          {/* thin line + red center underline */}
          <div className="relative mx-auto mt-5 h-px w-full max-w-4xl bg-black/10">
            <span className="absolute left-1/2 top-1/2 h-[3px] w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8102e]" />
          </div>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item) => (
            <Link
              key={item.slug}
              href={item.slug}
              className="group text-center"
            >
              <div className="relative mx-auto aspect-square w-full max-w-[240px]">
                {/* SALE badge */}
                {item.sale ? (
                  <span className="absolute left-3 top-3 z-10 rounded-sm bg-[#7aa62f] px-3 py-1 text-xs font-semibold text-white">
                    {item.sale}
                  </span>
                ) : null}

                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-contain  transition group-hover:scale-[1.02]"
                />
              </div>

              <h3 className="mt-6 text-lg font-medium text-black">
                {item.title}{" "}
                {item.vegan ? (
                  <FaLeaf className="ml-2 inline-block text-[13px] text-green-600" />
                ) : null}
              </h3>

              <Price price={item.price} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

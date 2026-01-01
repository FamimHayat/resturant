import Breadcrumb from "@/app/components/common/Breadcrumb";
import GoesGreatWith from "@/app/components/details/GoesGreatWith";
import Image from "next/image";
import Link from "next/link";
import { FiShoppingBag } from "react-icons/fi";

export default function ProductDetails({ searchParams }) {
  const product = {
    title: "Summer Pizza",
    desc: "Shrimp, Red Capsicum, Green Capsicum, Onion, Chilli flakes, Lemon Pepper, Mozzarella, finished with Aioli",
    img: "/pizza-4.webp",
    sizes: [
      { label: '12"', price: "$8.0" },
      { label: '18"', price: "$14.0" },
      { label: '20"', price: "$18.0" },
    ],
  };

  const selectedSize = searchParams?.size ?? product.sizes[0].label;
  const selected =
    product.sizes.find((s) => s.label === selectedSize) ?? product.sizes[0];

  return (
    <section className="bg-white">
      <Breadcrumb />

      <div className="mx-auto max-w-7xl px-4 py-10 md:py-16 mt-10">
        <div className="grid items-start gap-10 md:grid-cols-2 lg:gap-16">
          {/* LEFT: Image */}
          <div className="relative">
            <div className="relative mx-auto aspect-square max-w-[220px] md:max-w-[520px]">
              <Image
                src={product.img}
                alt={product.title}
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          {/* RIGHT: Content */}
          <div className="pt-2 lg:pt-6">
            <h1 className="text-3xl font-semibold tracking-tight text-black md:text-4xl">
              {product.title}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-black/60 md:text-base">
              <em>{product.desc}</em>
            </p>

            {/* ✅ Size Select */}
            <div className="mt-10">
              <div className="text-sm font-semibold text-black">
                Choose Size
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                {product.sizes.map((s) => {
                  const active = s.label === selected.label;
                  return (
                    <Link
                      key={s.label}
                      href={`?size=${encodeURIComponent(s.label)}`}
                      className={[
                        "inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold transition",
                        active
                          ? "border-black bg-black text-white"
                          : "border-black/15 bg-white text-black hover:bg-black/5",
                      ].join(" ")}
                    >
                      <span>{s.label}</span>
                      <span
                        className={active ? "text-white/90" : "text-black/60"}
                      >
                        {s.price}
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Selected price */}
              <div className="mt-5 text-sm text-black/70">
                Selected:{" "}
                <span className="font-semibold text-black">
                  {selected.label}
                </span>{" "}
                <span className="font-semibold">{selected.price}</span>
              </div>
            </div>

            {/* Quantity + Add to cart */}
            <div className="mt-10">
              <div className="text-sm font-semibold text-black">Quantity</div>

              <div className="mt-4 flex flex-wrap items-center gap-6">
                {/* Quantity pill (static) */}
                <div className="flex h-12 items-center rounded-full border border-black/15 bg-white px-4">
                  <span className="w-10 text-center text-black/60">–</span>
                  <span className="min-w-[56px] text-center text-sm font-medium text-black">
                    1
                  </span>
                  <span className="w-10 text-center text-black/60">+</span>
                </div>

                {/* Add to cart button */}
                <button
                  type="button"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#de802b] duration-150 hover:bg-[#ca6c1a] cursor-pointer px-10 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  <FiShoppingBag className="text-lg" />
                  Add to cart
                </button>
              </div>

              {/* Optional: show chosen size under button */}
              <p className="mt-4 text-xs text-black/50">
                Adding: {product.title} — {selected.label} ({selected.price})
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

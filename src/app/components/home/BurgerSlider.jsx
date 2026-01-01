"use client";

import Image from "next/image";
import Link from "next/link";

import { Splide, SplideSlide } from "@splidejs/react-splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";

import "@splidejs/splide/dist/css/splide.min.css";

const MENUS = [
  {
    name: "Classic Beef Burger",
    slug: "/burger/classic-beef",
    desc: "Crispy chicken, buffalo sauce, lettuce, ranch dressing.",
    img: "/burger-1.webp",
    prices: [
      { size: "Single", price: "$8.0" },
      { size: "Double", price: "$14.0" },
      { size: "Triple", price: "$18.0" },
    ],
  },
  {
    name: "BBQ Bacon Burger",
    slug: "/burger/bbq-bacon",
    desc: "Crispy chicken, buffalo sauce, lettuce, ranch dressing.",
    img: "/burger-2.webp",
    prices: [
      { size: "Single", price: "$11.0" },
      { size: "Double", price: "$18.0" },
      { size: "Triple", price: "$23.0" },
    ],
  },
  {
    name: "Cheese Lovers Burger",
    slug: "/burger/cheese-lovers",
    desc: "Crispy chicken, buffalo sauce, lettuce, ranch dressing.",
    img: "/burger-3.webp",
    prices: [
      { size: "Single", price: "$10.0" },
      { size: "Double", price: "$17.0" },
      { size: "Triple", price: "$22.0" },
    ],
  },
  {
    name: "Veggie Delight Burger",
    slug: "/burger/veggie-delight",
    desc: "Grilled veggie patty, lettuce, tomato, onion, vegan mayo.",
    img: "/burger-4.webp",
    prices: [
      { size: "Single", price: "$9.0" },
      { size: "Double", price: "$15.0" },
      { size: "Triple", price: "$20.0" },
    ],
  },
  {
    name: "Spicy Jalapeño Burger",
    slug: "/burger/spicy-jalapeno",
    desc: "Beef patty, jalapeños, pepper jack cheese, spicy sauce.",
    img: "/burger-5.webp",
    prices: [
      { size: "Single", price: "$9.0" },
      { size: "Double", price: "$14.0" },
      { size: "Triple", price: "$19.0" },
    ],
  },
  {
    name: "Hawaiian Pineapple Burger",
    slug: "/burger/hawaiian",
    desc: "Grilled pineapple, ham, beef patty, melted mozzarella.",
    img: "/burger-6.webp",
    prices: [
      { size: "Single", price: "$10.0" },
      { size: "Double", price: "$16.0" },
      { size: "Triple", price: "$21.0" },
    ],
  },
  {
    name: "Mediterranean Lamb Burger",
    slug: "/burger/mediterranean-lamb",
    desc: "Crispy chicken, buffalo sauce, lettuce, ranch dressing.",
    img: "/burger-7.webp",
    prices: [
      { size: "Single", price: "$10.0" },
      { size: "Double", price: "$16.0" },
      { size: "Triple", price: "$21.0" },
    ],
  },
  {
    name: "Buffalo Chicken Burger",
    slug: "/burger/buffalo-chicken",
    desc: "Crispy chicken, buffalo sauce, lettuce, ranch dressing.",
    img: "/burger-8.webp",
    prices: [
      { size: "Single", price: "$10.0" },
      { size: "Double", price: "$16.0" },
      { size: "Triple", price: "$21.0" },
    ],
  },
];

export default function BurgerSlider() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto sm:px-4">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 text-xs tracking-[0.25em] text-black/60">
            <span className="h-px w-16 bg-black/30" />
            OUR POPULAR MENUS
            <span className="h-px w-16 bg-black/30" />
          </div>

          <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            BURGER MENUS
          </h2>
        </div>

        {/* Slider */}
        <div className="mt-12">
          <Splide
            className="menu-splide "
            extensions={{ AutoScroll }}
            options={{
              type: "loop",

              perPage: 4,
              perMove: 1, // ✅ always move ONE item

              arrows: true,
              pagination: true,

              autoplay: true,
              interval: 3500, // ⬅️ slower autoplay
              pauseOnHover: true,
              resetProgress: true,

              speed: 900, // ⬅️ slower transition = smoother
              easing: "ease", // optional smooth easing

              breakpoints: {
                1024: {
                  perPage: 3,
                  perMove: 1,
                },
                640: {
                  perPage: 2,
                  perMove: 1,
                },
                480: {
                  perPage: 1,
                  perMove: 1,
                },
              },
            }}
          >
            {MENUS.map((item) => (
              <SplideSlide key={item.name}>
                <Link
                  href="/details"
                  className="group relative block overflow-hidden "
                >
                  {/* DEFAULT CARD */}
                  <div className="relative z-10 bg-white transition-opacity duration-300 group-hover:opacity-0 border-l-2 border-y border-black/20 py-10">
                    {/* Image */}
                    <div className="relative mx-auto aspect-square w-full max-w-[400px]">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        className="object-contain"
                      />
                    </div>

                    {/* Text */}
                    <div className="mt-8 mx-3 lg:mx-5 text-center">
                      <h3 className="text-xl font-extrabold uppercase tracking-tight text-black">
                        {item.name}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-black/60">
                        {item.desc}
                      </p>

                      <div className="mt-6 flex justify-center gap-6 text-sm font-semibold text-black">
                        {item.prices.map((p) => (
                          <div
                            key={p.size}
                            className="flex items-baseline gap-2"
                          >
                            <span className="text-black/70">{p.size}</span>
                            <span>{p.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* HOVER ORANGE CARD */}
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center  bg-brand text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-2xl  opacity-90">fhy.pizza</span>

                    <div className="relative my-6 aspect-square w-80">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        className="object-contain"
                      />
                    </div>

                    <h3 className="text-2xl font-extrabold uppercase">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-md tracking-tight border-b opacity-90">
                      confirm the order
                    </p>
                  </div>
                </Link>
              </SplideSlide>
            ))}
          </Splide>
        </div>
      </div>
    </section>
  );
}

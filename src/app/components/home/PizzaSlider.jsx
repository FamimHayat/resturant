"use client";

import Image from "next/image";
import Link from "next/link";

import { Splide, SplideSlide } from "@splidejs/react-splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";

import "@splidejs/splide/dist/css/splide.min.css";

const MENUS = [
  {
    name: "Margherita",
    slug: "/pizza/margherita",
    desc: "Tomato sauce, mozzarella, ham, pineapple.",
    img: "/pizza-1.webp",
    prices: [
      { size: '12"', price: "$8.0" },
      { size: '18"', price: "$14.0" },
      { size: '20"', price: "$18.0" },
    ],
  },
  {
    name: "BBQ Chicken",
    slug: "/pizza/bbq-chicken",
    desc: "Tomato sauce, mozzarella, ham, pineapple.",
    img: "/pizza-2.webp",
    prices: [
      { size: '12"', price: "$11.0" },
      { size: '18"', price: "$18.0" },
      { size: '20"', price: "$23.0" },
    ],
  },
  {
    name: "Four Cheese",
    slug: "/pizza/four-cheese",
    desc: "Tomato sauce, mozzarella, ham, pineapple.",
    img: "/pizza-3.webp",
    prices: [
      { size: '12"', price: "$10.0" },
      { size: '18"', price: "$17.0" },
      { size: '20"', price: "$22.0" },
    ],
  },
  {
    name: "Veggie Supreme",
    slug: "/pizza/veggie-supreme",
    desc: "Tomato sauce, mozzarella, ham, pineapple.",
    img: "/pizza-4.webp",
    prices: [
      { size: '12"', price: "$9.0" },
      { size: '18"', price: "$15.0" },
      { size: '20"', price: "$20.0" },
    ],
  },
  {
    name: "Pepperoni",
    slug: "/pizza/pepperoni",
    desc: "Tomato sauce, mozzarella, ham, pineapple.",
    img: "/pizza-5.webp",
    prices: [
      { size: '12"', price: "$9.0" },
      { size: '18"', price: "$14.0" },
      { size: '20"', price: "$19.0" },
    ],
  },
  {
    name: "Hawaiian",
    slug: "/pizza/hawaiian",
    desc: "Tomato sauce, mozzarella, ham, pineapple.",
    img: "/pizza-6.webp",
    prices: [
      { size: '12"', price: "$10.0" },
      { size: '18"', price: "$16.0" },
      { size: '20"', price: "$21.0" },
    ],
  },
  {
    name: "Mediterranean",
    slug: "/pizza/mediterranean",
    desc: "Tomato sauce, mozzarella, ham, pineapple.",
    img: "/pizza-7.webp",
    prices: [
      { size: '12"', price: "$10.0" },
      { size: '18"', price: "$16.0" },
      { size: '20"', price: "$21.0" },
    ],
  },
  {
    name: "Buffalo Chicken",
    slug: "/pizza/buffalo-chicken",
    desc: "Tomato sauce, mozzarella, ham, pineapple.",
    img: "/pizza-8.webp",
    prices: [
      { size: '12"', price: "$10.0" },
      { size: '18"', price: "$16.0" },
      { size: '20"', price: "$21.0" },
    ],
  },
];

export default function PizzaSlider() {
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
            PIZZA MENUS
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

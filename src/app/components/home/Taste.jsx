"use client";
import Image from "next/image";
import Link from "next/link";

export default function Taste() {
  return (
    <section className="relative overflow-hidden bg-[#f6f3ef]">
      {/* watermark */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 select-none">
        <p className="whitespace-nowrap text-center text-[11vw] font-extrabold tracking-tight text-black/5">
          THE TASTE YOU&apos;LL REMEMBER
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* LEFT: image */}
          <div className="relative">
            {/* note + arrow */}
            <div className="absolute -right-2 -top-6 z-20 hidden md:block">
              <div className="relative">
                <p className="font-[cursive] text-lg text-black/80">
                  Simply
                  <br />
                  Delicious
                </p>

                {/* simple arrow */}
                <svg
                  className="absolute -right-10 top-10"
                  width="70"
                  height="60"
                  viewBox="0 0 70 60"
                  fill="none"
                >
                  <path
                    d="M10 10 C 35 10, 40 40, 60 45"
                    stroke="black"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M52 38 L 61 45 L 50 50"
                    stroke="black"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* food image circle */}
            <div className="relative mx-auto aspect-square w-[86%] max-w-[520px] rounded-full">
              {/* Use your own image path here */}
              <Image
                src="/taste.webp"
                alt="Food"
                fill
                priority
                className="rounded-full object-cover shadow-2xl"
              />

              {/* ORDER NOW badge */}
              <Link
                href="/order"
                className="absolute right-[-10px] top-1/2 z-20 grid h-20 w-20 -translate-y-1/2 place-items-center rounded-full bg-black text-center text-sm font-bold leading-tight text-white shadow-lg hover:scale-[1.03] transition"
              >
                ORDER
                <br />
                NOW
              </Link>
            </div>
          </div>

          {/* RIGHT: text */}
          <div className="relative">
            <p className="max-w-md text-sm leading-7 text-black/70">
              We are a small boutique catering company specializing in creating
              unique and personalized experiences to handle any of your event
              needs.
            </p>

            <h1 className="mt-6 text-5xl font-extrabold uppercase leading-[1.05] tracking-tight text-black md:text-6xl">
              Taste the
              <br />
              Mediterranean
              <br />
              Culture
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-black/70">
              Lorem ipsum dolor sit enim ametys consec atetur adipisicing elit
              eiusmod tempors incididunts labore dolore magna aliqua enim mini
              veniam quis nostrud exercitation ullamcos laboris nisiut aliquip
              consequat reprehenderit.
            </p>

            {/* signature */}
            <div className="mt-10">
              <p className="font-[cursive] text-4xl text-black/80">Mike Dean</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

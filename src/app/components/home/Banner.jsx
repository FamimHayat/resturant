import Image from "next/image";
import Link from "next/link";
import React from "react";

const Banner = () => {
  return (
    <section className="relative h-[70vh] w-full">
      {/* Background Image */}
      <Image
        src="/banner.jpg"
        alt="Restaurant banner"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Text Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-glow px-8 py-6 rounded-2xl text-center">
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-10">
            Fine Dining Experience
          </h1>
          <p className="mt-3 text-white/80 text-xl mb-10">
            Taste the tradition, feel the luxury
          </p>
          <Link href={"/aboutus"} className="text-2xl text-white text-glow ">
            about us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Banner;

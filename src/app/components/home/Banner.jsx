import Image from "next/image";

const Banner = () => {
  return (
    <section className="relative grid h-[95dvh] grid-cols-1 md:grid-cols-2">
      {/* Pizza Image */}
      <div className="relative">
        <Image
          src="/banner-pizza.webp"
          alt="Pizza banner"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Burger Image */}
      <div className="relative hidden md:block">
        <Image
          src="/banner-burger.webp"
          alt="Burger banner"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20 md:bg-black/40" />
      </div>

      {/* Centered Text */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-center">
        <div className=" px-6">
          <h1 className=" font-extrabold tracking-tight text-white text-6xl md:text-8xl lg:text-9xl text-glow">
            Fresh & Hot
            <span className="hidden md:block text-brand text-shadow border-b-4 border-b-white w-fit mx-auto">
              Delicious Food
            </span>
            <span className="block md:hidden text-brand text-shadow border-b-4 border-b-white w-fit mx-auto mt-5">
              Delicious
              <br /> Food
            </span>
          </h1>

          <p className="mt-6 text-base text-white/85 md:text-lg">
            Crafted with fresh ingredients and delivered hot to your door.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Banner;

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { IoCallOutline } from "react-icons/io5";

const TOP_LINKS = ["Order Online", "Pages", "News", "Full Menu"];

const CATEGORIES = [
  { label: "Pizza", icon: PizzaIcon, href: "/menu/pizza" },
  { label: "Burgers", icon: BurgerIcon, href: "/menu/burgers" },

  { label: "Pasta", icon: FriesIcon, href: "/menu/fries" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location, setLocation] = useState("London");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50",
        "bg-brand text-white",
        scrolled ? "shadow-lg" : "",
      ].join(" ")}
    >
      {/* Top bar */}
      <div className="mx-auto lg:container px-4">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand */}
          <Link href="/" onClick={closeMobile} className="flex items-center">
            <span className="text-3xl font-semibold tracking-tight text-white text-shadow-deep">
              fhy.pizza
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold ">
            {TOP_LINKS.map((t) => (
              <Link
                key={t}
                href={toHref(t)}
                className="text-white/90 duration-200 hover:text-black/90 "
              >
                {t}
              </Link>
            ))}
          </div>

          {/* Right cluster (desktop) */}
          <div className="hidden md:flex items-center gap-5">
            {/* Location */}
            <div className="flex items-center gap-2 text-sm">
              <span className="opacity-90">Call and Order in</span>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="bg-transparent border border-white/25 rounded-lg px-2 py-1 text-sm outline-none"
              >
                <option className="text-black" value="London">
                  Dhaka
                </option>
                <option className="text-black" value="Manchester">
                  Narayangonj
                </option>
                <option className="text-black" value="Birmingham">
                  Narshingdi
                </option>
              </select>
            </div>

            {/* Phone */}
            <a href="tel:+018XXXXXXXX" className="text-2xl font-extrabold">
              <IoCallOutline className="lg:hidden" />{" "}
              <span className="hidden lg:flex">018XXXXXXXX</span>
            </a>

            {/* Cart pill */}
            <button
              href="/cart"
              className="flex items-center gap-2 rounded-full bg-[#77a31b] px-4 py-2 text-sm font-bold shadow-sm hover:brightness-105 transition cursor-pointer"
            >
              <ScooterIcon className="h-7 lg:h-5 w-7 lg:w-5" />
              <span className="hidden lg:flex">Your Cart is Empty</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2 hover:bg-white/10"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="relative block h-4 w-5">
              {["top-0", "top-1.5", "top-3"].map((pos, i) => (
                <span
                  key={i}
                  className={[
                    "absolute left-0 h-0.5 w-5 bg-white transition",
                    pos,
                    mobileOpen && i === 0 && "translate-y-1.5 rotate-45",
                    mobileOpen && i === 1 && "opacity-0",
                    mobileOpen && i === 2 && "-translate-y-1.5 -rotate-45",
                  ].join(" ")}
                />
              ))}
            </span>
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/15" />

      {/* Category row */}
      <div className="mx-auto px-4">
        <div className="flex h-14 items-center  justify-center gap-7 overflow-x-auto whitespace-nowrap">
          {CATEGORIES.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="group flex items-center gap-2 text-white/90 duration-200 hover:text-black/90"
            >
              <c.icon className="h-6 w-6" />
              <span className="text-sm font-semibold">{c.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={[
          "md:hidden overflow-hidden transition-[max-height,opacity] duration-300",
          mobileOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <div className="mx-auto  px-4 pb-4 pt-3">
          <div className="grid gap-2">
            {TOP_LINKS.map((t) => (
              <Link
                key={t}
                href={toHref(t)}
                onClick={closeMobile}
                className="rounded-xl px-3 py-2 hover:bg-white/10 font-semibold"
              >
                {t}
              </Link>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-white/15 p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm">
                <div className="opacity-90">Call and Order in</div>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1 bg-transparent border border-white/25 rounded-lg px-2 py-1 text-sm outline-none w-full"
                >
                  <option className="text-black" value="London">
                    London
                  </option>
                  <option className="text-black" value="Manchester">
                    Manchester
                  </option>
                  <option className="text-black" value="Birmingham">
                    Birmingham
                  </option>
                </select>
              </div>

              <a href="tel:+54548779654" className="text-lg font-extrabold">
                54 548 779 654
              </a>
            </div>

            <Link
              href="/cart"
              onClick={closeMobile}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#77a31b] px-4 py-3 text-sm font-bold hover:brightness-105 transition"
            >
              <ScooterIcon className="h-5 w-5" />
              <span>Your Cart is Empty</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function toHref(label) {
  const slug = label.toLowerCase().replace(/\s+/g, "-");
  return `/${slug}`;
}

/* ---------- Icons (inline SVG) ---------- */

function IconBase({ children, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function PizzaIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 3c4.8 0 8.8 1.8 9 2L12 21 3 5c.2-.2 4.2-2 9-2Z" />
      <path d="M7.5 9.2c3-1.3 6-1.3 9 0" />
      <circle cx="10" cy="11" r="1" />
      <circle cx="14" cy="13" r="1" />
    </IconBase>
  );
}

function BurgerIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M5 9c0-3 14-3 14 0" />
      <path d="M6 10h12" />
      <path d="M6 13h12" />
      <path d="M7 15h10" />
      <path d="M5 17c0 2 14 2 14 0" />
    </IconBase>
  );
}

function BowlIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 12c0 5 16 5 16 0" />
      <path d="M6 12c0-4 12-4 12 0" />
      <path d="M8 20h8" />
    </IconBase>
  );
}

function TacoIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M5 14c1-6 13-6 14 0" />
      <path d="M6 14c2 5 10 5 12 0" />
      <path d="M8 11l.5 1" />
      <path d="M12 10l.5 1" />
      <path d="M16 11l.5 1" />
    </IconBase>
  );
}

function WrapIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M7 7c4-4 10 2 6 6l-6 6c-2 2-5-.5-3-3l6-6" />
      <path d="M10 10l4 4" />
    </IconBase>
  );
}

function FriesIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M6 3v7" />
      <path d="M10 3v7" />
      <path d="M14 3v7" />
      <path d="M18 3v7" />
      <path d="M6 10h12l-1 11H7L6 10Z" />
    </IconBase>
  );
}

function DrinkIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M8 3h8l-1 18H9L8 3Z" />
      <path d="M7 8h10" />
      <path d="M16 3l2 3" />
    </IconBase>
  );
}

function ScooterIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M5 16h7l3-8h2" />
      <path d="M10 16l2-5" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
      <path d="M18 8h2" />
    </IconBase>
  );
}

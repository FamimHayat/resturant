"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={[
        "sticky top-0 z-50 mx-auto my-5 max-w-[calc(100%-2.5rem)] border-b-5 border-brand nav-custom-shadow",
        scrolled
          ? "bg-[#1A1A1D] backdrop-blur rounded-b-2xl "
          : "bg-[#1A1A1D] rounded-2xl",
      ].join(" ")}
    >
      <nav className="mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2" onClick={close}>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded bg-white text-2xl text-black font-bold">
              fhy
            </span>
            <p className="text-xl text-white">Kitchen</p>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7 text-lg text-white">
            {["menu", "about", "gallery", "location", "contact"].map((item) => (
              <Link
                key={item}
                href={`/${item}`}
                className="hover:text-brand transition"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Link>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/order"
              className="rounded-xl px-4 py-2 text-lg border border-white/20  hover:bg-brand transition text-white"
            >
              Order Online
            </Link>
            <Link
              href="/reserve"
              className="rounded-xl px-4 py-2 text-lg bg-white text-black hover:bg-brand hover:text-white transition"
            >
              Reserve
            </Link>
          </div>

          {/* Mobile button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2 "
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-5">
              {["top-0", "top-1.5", "top-3"].map((pos, i) => (
                <span
                  key={i}
                  className={[
                    "absolute left-0 h-0.5 w-5 bg-brand transition",
                    pos,
                    open && i === 0 && "translate-y-1.5 rotate-45",
                    open && i === 1 && "opacity-0",
                    open && i === 2 && "-translate-y-1.5 -rotate-45",
                  ].join(" ")}
                />
              ))}
            </span>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={[
            "md:hidden overflow-hidden transition-[max-height,opacity] duration-300",
            open ? "max-h-100 opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
        >
          <div className="pb-4 pt-2 border-t border-white/10">
            <div className="flex flex-col gap-2 text-lg">
              {["menu", "about", "gallery", "location", "contact"].map(
                (item) => (
                  <NavItem key={item} href={`/${item}`} onClick={close}>
                    {item}
                  </NavItem>
                )
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                href="/order"
                onClick={close}
                className="rounded-xl px-4 py-2 text-lg border border-white/20 hover:bg-white/10 transition text-center text-white"
              >
                Order Online
              </Link>
              <Link
                href="/reserve"
                onClick={close}
                className="rounded-xl px-4 py-2 text-lg bg-white text-black hover:bg-white/90 transition text-center"
              >
                Reserve
              </Link>
            </div>

            <div className="mt-4  rounded-xl bg-white/10 p-3 text-sm text-white/70">
              <div className="flex items-center justify-between">
                <span>Open: 12pm – 11pm</span>
                <span>(555) 012-3456</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

function NavItem({ href, children, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="rounded-xl px-3 py-2 text-white hover:bg-white/10 transition capitalize"
    >
      {children}
    </Link>
  );
}

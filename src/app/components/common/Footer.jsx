// ✅ Server Component Footer (different style, same layout vibe)
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaDribbble,
} from "react-icons/fa";

const SOCIALS = [
  { href: "#", label: "Facebook", Icon: FaFacebookF },
  { href: "#", label: "Twitter", Icon: FaTwitter },
  { href: "#", label: "Instagram", Icon: FaInstagram },
  { href: "#", label: "YouTube", Icon: FaYoutube },
  { href: "#", label: "Dribbble", Icon: FaDribbble },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-16">
        {/* Top: Social row */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {SOCIALS.map(({ href, label, Icon }) => (
            <Link
              key={label}
              href={href}
              aria-label={label}
              className="group grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 backdrop-blur transition  hover:bg-brand"
            >
              <Icon className="text-[15px] text-white/80 transition group-hover:text-white" />
            </Link>
          ))}
        </div>

        {/* Middle: Brand */}
        <div className="mt-10 text-center">
          {/* Different style: modern wordmark pill */}
          <div className="inline-flex items-center gap-3 py-3">
            <span className="h-2 w-2 rounded-full bg-[#de802b]" />
            <span className="text-2xl md:text-5xl text-glow font-extrabold tracking-tight">
              fhy.pizza
            </span>
          </div>
        </div>

        {/* Info row */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center text-sm text-white/75 md:flex-row md:gap-6">
          <span className="font-medium text-white/90">Pizzaro Restaurant</span>
          <span className="hidden h-4 w-px bg-white/15 md:block" />
          <span>901-947 South Drive, Houston, TX 77057, USA</span>
          <span className="hidden h-4 w-px bg-white/15 md:block" />
          <span>
            Telephone: <span className="text-white/90">+1 555 1234</span>
          </span>
          <span className="hidden h-4 w-px bg-white/15 md:block" />
          <span>
            Fax: <span className="text-white/90">+1 555 4444</span>
          </span>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 text-center text-md text-white/45">
          © {new Date().getFullYear()}{" "}
          <Link
            href={"http://famimhayat.dev/"}
            className="text-xl mx-2 text-white/80 underline"
          >
            fhy
          </Link>
          . All rights reserved.
        </div>
      </div>
    </footer>
  );
}

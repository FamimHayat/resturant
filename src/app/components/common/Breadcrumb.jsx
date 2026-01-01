"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <div
      className="h-18  md:h-25 bg-cover bg-center px-3 over flow-hidden  flex items-center mt-23 md:mt-25 bg-black/10"
      style={{ backgroundImage: "url('/breadcrumb.jpg')" }}
    >
      <div className="container flex items-center justify-between px-2   font-jakarta">
        <nav
          aria-label="Breadcrumb"
          className="my-2  sm:my-3 lg:my-6 rounded-2xl"
        >
          <ol className="flex items-center justify-center space-x-2 text-xl px-5 py-1 md:py-1.5  b w-fit ">
            <li>
              <Link
                href="/"
                className="text-xl  font-jakarta  mt-0.5 text-text text-glow hover:underline"
              >
                Home
              </Link>
            </li>

            {segments.map((segment, index) => {
              const href = "/" + segments.slice(0, index + 1).join("/");
              const isLast = index === segments.length - 1;

              return (
                <li key={href} className="text-xl flex items-center space-x-2">
                  <span className="text-xl   text-lightBrand">/</span>
                  {isLast ? (
                    <span className="text-xl font-jakarta text-text text-glow">
                      {decodeURIComponent(segment)}
                    </span>
                  ) : (
                    <Link
                      href={href}
                      className="text-brand text-border hover:underline capitalize"
                    >
                      {decodeURIComponent(segment)}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}

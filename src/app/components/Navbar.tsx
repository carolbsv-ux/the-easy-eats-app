
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const logo =
  "https://cdn.shopify.com/s/files/1/1103/0436/2821/files/Logotip_The_Easy_Eats_Club.png?v=1794742812";

const links = [
  { href: "/", label: "Home" },
  { href: "/my-library", label: "My Library" },
  { href: "/cookbooks", label: "Explore Cookbooks" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-[#DDD7CB] bg-[#F7F3ED]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-4 sm:flex-row sm:justify-between"
      >
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="The Easy Eats Club — Home"
        >
          <Image
            src={logo}
            alt=""
            width={60}
            height={60}
            unoptimized
            className="h-[54px] w-[54px] object-contain"
          />

          <span className="text-lg font-extrabold tracking-tight text-[#263B30]">
            The Easy Eats{" "}
            <span className="text-[#C62820]">
              Club
            </span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-5">
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-bold transition-colors ${
                  active
                    ? "text-[#C62820]"
                    : "text-[#31583F] hover:text-[#C62820]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

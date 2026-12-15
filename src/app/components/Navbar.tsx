"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const logo = "https://cdn.shopify.com/s/files/1/1103/0436/2821/files/Logotip_The_Easy_Eats_Club.png?v=1794742812";
const links = [
  { href: "/", label: "Home" },
  { href: "/my-library", label: "My Library" },
  { href: "/cookbooks", label: "Explore Cookbooks" },
];
type Account = { authenticated: boolean; email?: string | null; name?: string | null; profileUnavailable?: boolean };

export default function Navbar() {
  const pathname = usePathname();
  const [account, setAccount] = useState<Account | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/auth/account", { cache: "no-store", credentials: "same-origin", signal: controller.signal })
      .then(async (response) => response.ok ? (await response.json()) as Account : { authenticated: false })
      .then((data) => { if (!controller.signal.aborted) setAccount(data); })
      .catch(() => { if (!controller.signal.aborted) setAccount({ authenticated: false }); });
    return () => controller.abort();
  }, [pathname]);

  return (
    <header className="border-b border-[#DDD7CB] bg-[#F7F3ED]">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-4 sm:flex-row sm:justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="The Easy Eats Club - Home">
          <Image src={logo} alt="" width={60} height={60} unoptimized className="h-[54px] w-[54px] object-contain" />
          <span className="text-lg font-extrabold tracking-tight text-[#263B30]">The Easy Eats <span className="text-[#C62820]">Club</span></span>
        </Link>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}
              className={`text-sm font-bold transition-colors ${pathname === link.href ? "text-[#C62820]" : "text-[#31583F] hover:text-[#C62820]"}`}>
              {link.label}
            </Link>
          ))}
          {account?.authenticated ? (
            <div className="relative">
              <button type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}
                className="rounded-full border border-[#31583F] bg-white px-4 py-2 text-sm font-bold text-[#263B30]">
                My Account <span aria-hidden="true">⌄</span>
              </button>
              {open && (
                <div className="absolute right-0 z-50 mt-2 w-72 max-w-[90vw] rounded-2xl border border-[#DDD7CB] bg-white p-4 shadow-xl">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#31583F]">Signed in as</p>
                  <p className="mt-1 break-all text-sm font-semibold text-[#263B30]">{account.email || account.name || "Account details unavailable"}</p>
                  <Link onClick={() => setOpen(false)} href="/my-library" className="mt-4 block rounded-lg bg-[#F7F3ED] px-4 py-3 text-sm font-bold text-[#31583F]">My Library</Link>
                  <form action="/api/auth/logout" method="post" className="mt-2">
                    <button type="submit" className="w-full rounded-lg border border-[#C62820] px-4 py-3 text-left text-sm font-bold text-[#C62820]">Log out</button>
                  </form>
                </div>
              )}
            </div>
          ) : account && (
            <Link href="/api/auth/login" className="rounded-full bg-[#C62820] px-4 py-2 text-sm font-bold text-white">Log in</Link>
          )}
        </div>
      </nav>
    </header>
  );
}

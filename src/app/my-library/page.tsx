
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cookbooks } from "@/data/cookbooks";

type OrdersResponse = {
  success: boolean;
  error?: string;
  testMatches?: {
    fourWeeks?: boolean;
    christmas?: boolean;
  };
  moreOrdersExist?: boolean;
  incompleteLineItems?: boolean;
};

export default function MyLibraryPage() {
  const [ownedIds, setOwnedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [incomplete, setIncomplete] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPurchases() {
      try {
        const response = await fetch("/api/shopify/orders", {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
          signal: controller.signal,
        });

        const data =
          (await response.json()) as OrdersResponse;

        if (!response.ok || !data.success) {
          throw new Error(
            data.error || "Could not load your purchases."
          );
        }

        if (!data.testMatches) {
          throw new Error(
            "Purchase information is unavailable."
          );
        }

        const purchased: string[] = [];

        if (data.testMatches.fourWeeks === true) {
          purchased.push("four-weeks");
        }

        if (data.testMatches.christmas === true) {
          purchased.push("christmas");
        }

        if (!controller.signal.aborted) {
          setOwnedIds(purchased);
          setIncomplete(
            data.moreOrdersExist === true ||
            data.incompleteLineItems === true
          );
        }
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Could not load your library."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPurchases();

    return () => controller.abort();
  }, []);

  const ownedCookbooks = cookbooks.filter((book) =>
    ownedIds.includes(book.id)
  );

  return (
    <main className="min-h-screen bg-[#F7F3ED] px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <header className="my-12 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
            The Easy Eats Club
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#263B30]">
            My <span className="text-[#C62820]">Library.</span>
          </h1>

          <p className="mt-4 text-[#625E57]">
            Your cookbooks, all in one place.
          </p>
        </header>

        {loading && (
          <div className="rounded-2xl border border-[#DDD7CB] bg-white p-10 text-center">
            <p className="font-bold text-[#263B30]">
              Checking your purchases...
            </p>

            <p className="mt-2 text-sm text-[#625E57]">
              We're connecting to Shopify.
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-[#DDD7CB] bg-white p-10 text-center">
            <h2 className="text-xl font-extrabold text-[#263B30]">
              We couldn't load your library.
            </h2>

            <p className="mt-3 text-sm text-[#625E57]">
              Please try again or sign in again.
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-[#C62820] px-6 py-3 text-sm font-bold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {incomplete && (
              <div className="mb-6 rounded-2xl border border-[#DDD7CB] bg-white p-5 text-center text-sm text-[#625E57]">
                We're still checking some of your
                purchase history. Your library may
                be incomplete.
              </div>
            )}

            {ownedCookbooks.length === 0 && (
              <div className="rounded-2xl border border-[#DDD7CB] bg-white p-10 text-center">
                <h2 className="text-2xl font-extrabold text-[#263B30]">
                  Your library is waiting!
                </h2>

                <p className="mx-auto mt-4 max-w-md text-sm text-[#625E57]">
                  {incomplete
                    ? "We haven't found your cookbooks in the orders checked so far."
                    : "We haven't found any cookbook purchases for this account."}
                </p>

                <Link
                  href="/cookbooks"
                  className="mt-6 inline-flex rounded-full bg-[#C62820] px-6 py-4 text-sm font-bold text-white"
                >
                  Explore Cookbooks →
                </Link>
              </div>
            )}

            <section className="grid gap-6 sm:grid-cols-2">
              {ownedCookbooks.map((book) => (
                <article
                  key={book.id}
                  className="overflow-hidden rounded-2xl border border-[#DDD7CB] bg-white"
                >
                  <div className="relative h-72 bg-[#EEE8DC] sm:h-80">
                    <Image
                      src={book.image}
                      alt={`${book.title} cookbook cover`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-contain p-4"
                    />
                  </div>

                  <div className="p-6 text-center">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
                      In your library
                    </p>

                    <h2 className="mt-2 text-2xl font-extrabold text-[#263B30]">
                      {book.title}
                    </h2>

                    <p className="mt-3 text-sm text-[#625E57]">
                      {book.description}
                    </p>

                    <p className="mt-5 text-sm font-bold text-[#31583F]">
                      ✓ Purchase Found
                    </p>

                    <Link
                      href={`/cookbooks/${book.slug}`}
                      className="mt-5 flex w-full items-center justify-center rounded-full bg-[#C62820] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#A8201A]"
                    >
                      Open Cookbook →
                    </Link>
                  </div>
                </article>
              ))}
            </section>
          </>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/cookbooks"
            className="inline-flex rounded-full border-2 border-[#31583F] px-6 py-3 text-sm font-bold text-[#31583F] hover:bg-[#E4EDE6]"
          >
            Explore More Cookbooks →
          </Link>
        </div>

        <p className="mt-8 text-center text-xs text-[#625E57]">
          Development preview — purchases are checked
          through Shopify. Final access protection
          is not yet enabled.
        </p>
      </div>
    </main>
  );
}

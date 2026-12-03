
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

export default function Home() {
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
      } catch {
        if (!controller.signal.aborted) {
          setError("We couldn't load your cookbooks.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPurchases();

    return () => controller.abort();
  }, []);

  const ownedBooks = cookbooks.filter((book) =>
    ownedIds.includes(book.id)
  );

  const otherBooks = cookbooks.filter(
    (book) => !ownedIds.includes(book.id)
  );

  return (
    <main className="min-h-screen bg-[#F7F3ED] px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
            Welcome to The Easy Eats Club
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#263B30] md:text-5xl">
            Welcome to your{" "}
            <span className="text-[#C62820]">
              kitchen! 🍅
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-[#625E57]">
            Your cookbooks, your favourite recipes
            and a little inspiration — all in one place.
          </p>
        </header>

        {loading && (
          <section className="mb-12 rounded-2xl border border-[#DDD7CB] bg-white p-10 text-center">
            <p className="font-bold text-[#263B30]">
              Getting your kitchen ready...
            </p>
            <p className="mt-2 text-sm text-[#625E57]">
              We're checking your cookbooks.
            </p>
          </section>
        )}

        {!loading && error && (
          <section className="mb-12 rounded-2xl border border-[#DDD7CB] bg-white p-10 text-center">
            <h2 className="text-xl font-extrabold text-[#263B30]">
              We couldn't load your cookbooks.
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
          </section>
        )}

        {!loading && !error && (
          <>
            {incomplete && (
              <div className="mb-8 rounded-2xl border border-[#DDD7CB] bg-white p-5 text-sm text-[#625E57]">
                We're still checking some of your
                purchase history. Some cookbooks
                may not appear yet.
              </div>
            )}

            <section className="mb-12">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-extrabold text-[#263B30]">
                  Your cookbooks
                </h2>

                <Link
                  href="/my-library"
                  className="text-sm font-bold text-[#31583F] underline"
                >
                  View My Library →
                </Link>
              </div>

              {ownedBooks.length === 0 ? (
                <div className="rounded-2xl border border-[#DDD7CB] bg-white p-8 text-center">
                  <h3 className="text-xl font-extrabold text-[#263B30]">
                    Your cookbook collection starts here!
                  </h3>

                  <p className="mt-3 text-sm text-[#625E57]">
                    {incomplete
                      ? "We haven't found your cookbooks in the orders checked so far."
                      : "You haven't got any cookbooks in your library yet. Take a look at what's cooking below!"}
                  </p>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  {ownedBooks.map((book) => (
                    <article
                      key={book.id}
                      className="overflow-hidden rounded-2xl border border-[#DDD7CB] bg-white"
                    >
                      <div className="relative h-60 bg-[#EEE8DC]">
                        <Image
                          src={book.image}
                          alt={`${book.title} cookbook cover`}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-contain p-4"
                        />
                      </div>

                      <div className="p-5">
                        <p className="text-xs font-bold uppercase tracking-wide text-[#31583F]">
                          In your library
                        </p>

                        <h3 className="mt-2 text-xl font-extrabold text-[#263B30]">
                          {book.title}
                        </h3>

                        <Link
                          href={`/cookbooks/${book.slug}`}
                          className="mt-5 flex items-center justify-center rounded-full bg-[#C62820] px-5 py-3 text-sm font-bold text-white"
                        >
                          Open Cookbook →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="mb-12">
              <h2 className="mb-5 text-2xl font-extrabold text-[#263B30]">
                Discover something new
              </h2>

              {otherBooks.length === 0 ? (
                <div className="rounded-2xl border border-[#DDD7CB] bg-white p-8 text-center">
                  <p className="font-bold text-[#263B30]">
                    You've discovered all our cookbooks!
                  </p>

                  <p className="mt-2 text-sm text-[#625E57]">
                    Keep an eye out for more delicious recipes.
                  </p>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  {otherBooks.map((book) => (
                    <article
                      key={book.id}
                      className="overflow-hidden rounded-2xl border border-[#DDD7CB] bg-white"
                    >
                      <div className="relative h-52 bg-[#EEE8DC]">
                        <Image
                          src={book.image}
                          alt={`${book.title} cookbook cover`}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-contain p-4"
                        />
                      </div>

                      <div className="p-5">
                        <p className="text-xs font-bold uppercase tracking-wide text-[#C62820]">
                          Discover a new cookbook
                        </p>

                        <h3 className="mt-2 text-xl font-extrabold text-[#263B30]">
                          {book.title}
                        </h3>

                        <p className="mt-2 text-sm text-[#625E57]">
                          {book.description}
                        </p>

                        <Link
                          href={`/cookbooks/${book.slug}`}
                          className="mt-5 flex items-center justify-center rounded-full border-2 border-[#31583F] px-5 py-3 text-sm font-bold text-[#31583F]"
                        >
                          Explore Cookbook →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        <section className="rounded-2xl border border-[#DDD7CB] bg-white p-7 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
            Coming soon
          </p>

          <h2 className="mt-3 text-2xl font-extrabold text-[#263B30]">
            Your kitchen tools
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#625E57]">
            Your free weekly meal planner, shopping lists
            and favourite recipes will live here,
            ready whenever you need them.
          </p>
        </section>

        <p className="mt-8 text-center text-xs text-[#625E57]">
          Development preview — purchases are checked
          through Shopify. Final access protection
          is not yet enabled.
        </p>
      </div>
    </main>
  );
}


import Link from "next/link";
import Image from "next/image";
import { cookbooks } from "@/data/cookbooks";

export default function CookbooksPage() {
  return (
    <main className="min-h-screen bg-[#F7F3ED] px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <header className="my-12 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
            The Easy Eats Club
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#263B30] md:text-5xl">
            Explore our{" "}
            <span className="text-[#C62820]">
              cookbooks.
            </span>
          </h1>

          <p className="mt-4 text-[#625E57]">
            Discover new collections and grow your
            personal recipe library.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2">
          {cookbooks.map((book) => (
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

              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
                  {book.recipeCount} recipes
                </p>

                <h2 className="mt-2 text-2xl font-extrabold text-[#263B30]">
                  {book.title}
                </h2>

                <p className="mt-3 min-h-14 text-sm text-[#625E57]">
                  {book.description}
                </p>

                <p className="mt-5 text-lg font-extrabold text-[#263B30]">
                  £{book.price.toFixed(2)}
                </p>

                <Link
                  href={`/cookbooks/${book.slug}`}
                  className="mt-4 flex w-full items-center justify-center rounded-full bg-[#31583F] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#263B30]"
                >
                  Preview Cookbook →
                </Link>
              </div>
            </article>
          ))}
        </section>

        <p className="mt-8 text-center text-xs text-[#625E57]">
          Development preview only — purchases and
          access permissions are not yet connected.
        </p>
      </div>
    </main>
  );
}

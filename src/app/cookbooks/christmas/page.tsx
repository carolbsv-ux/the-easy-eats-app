
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { hasCookbookAccess } from "@/lib/cookbook-access";

const categories = [
  {
    title: "Christmas Mains",
    count: 10,
    description:
      "Festive centrepieces, traditional favourites and vegetarian alternatives.",
    icon: "🍗",
  },
  {
    title: "Party Snacks & Sides",
    count: 10,
    description:
      "Delicious bites and easy-to-share dishes for Christmas gatherings.",
    icon: "🥗",
  },
  {
    title: "Christmas Treats",
    count: 5,
    description:
      "Sweet festive favourites and delicious desserts.",
    icon: "🍰",
  },
];

async function ProtectedChristmasContent() {
  const hasAccess = await hasCookbookAccess("christmas");

  if (!hasAccess) {
    redirect("/my-library");
  }

  return (
    <main className="min-h-screen bg-[#F7F3ED] px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/my-library"
          className="text-sm font-bold text-[#31583F]"
        >
          ← Back to My Library
        </Link>

        <header className="mx-auto my-12 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
            The Easy Eats Club
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#263B30] md:text-5xl">
            Christmas Made
            <span className="block text-[#C62820]">
              Easy.
            </span>
          </h1>

          <p className="mt-5 text-[#625E57]">
            25 festive recipes, plus your Christmas
            Meal Planning Kit.
          </p>

          <div className="mt-6 inline-flex rounded-full bg-[#E4EDE6] px-5 py-2 text-sm font-bold text-[#31583F]">
            25 recipes · Planning Kit included
          </div>
        </header>

        <section className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.title}
              className="rounded-2xl border border-[#DDD7CB] bg-white p-6 text-center"
            >
              <div className="mb-5 text-5xl">
                {category.icon}
              </div>

              <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
                {category.count} recipes
              </p>

              <h2 className="mt-3 text-2xl font-extrabold text-[#263B30]">
                {category.title}
              </h2>

              <p className="mt-3 text-sm text-[#625E57]">
                {category.description}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-10 rounded-2xl border border-[#DDD7CB] bg-white p-7 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
            Included with your cookbook
          </p>

          <h2 className="mt-3 text-2xl font-extrabold text-[#263B30]">
            Christmas Meal Planning Kit
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#625E57]">
            Choose from six ready-made festive menus,
            each with its own shopping list and cooking
            timeline. Or mix and match the 25 recipes
            however you like.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              "6 Ready-Made Menus",
              "Printable Shopping Lists",
              "Cooking Timelines",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl bg-[#F7F3ED] px-4 py-4 text-sm font-bold text-[#31583F]"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-[#625E57]">
          Development preview — recipes coming soon.
        </p>
      </div>
    </main>
  );
}

export default function ChristmasCookbookPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7F3ED] px-5 py-20">
          <div className="mx-auto max-w-5xl text-center">
            <p className="font-bold text-[#263B30]">
              Getting your cookbook ready...
            </p>

            <p className="mt-3 text-sm text-[#625E57]">
              We're checking your access.
            </p>
          </div>
        </main>
      }
    >
      <ProtectedChristmasContent />
    </Suspense>
  );
}

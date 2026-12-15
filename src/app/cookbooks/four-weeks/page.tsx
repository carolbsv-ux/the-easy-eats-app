
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { hasCookbookAccess } from "@/lib/cookbook-access";
import { getRecipesByWeek } from "@/data/recipes";
import { recipeDetails } from "@/data/recipe-details";

const weeks = [
  {
    number: 1,
    title: "Week One",
    description: "Your first seven easy dinner recipes.",
  },
  {
    number: 2,
    title: "Week Two",
    description: "Seven more dinners to discover.",
  },
  {
    number: 3,
    title: "Week Three",
    description: "Keep your dinner planning simple.",
  },
  {
    number: 4,
    title: "Week Four",
    description: "Your final week of dinner ideas.",
  },
];

async function ProtectedFourWeeksContent() {
  const hasAccess = await hasCookbookAccess("four-weeks");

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
            What&apos;s for Dinner?
            <span className="block text-[#C62820]">
              Sorted!
            </span>
          </h1>

          <p className="mt-5 text-[#625E57]">
            28 easy dinner recipes organised into four weeks,
            with weekly shopping lists.
          </p>

          <div className="mt-6 inline-flex rounded-full bg-[#E4EDE6] px-5 py-2 text-sm font-bold text-[#31583F]">
            4 weeks · 28 recipes
          </div>
        </header>

        <section className="mb-8">
          <h2 className="mb-5 text-2xl font-extrabold text-[#263B30]">
            Your four weeks
          </h2>

          <div className="grid items-start gap-4 sm:grid-cols-2">
            {weeks.map((week) => {
              const weekRecipes = getRecipesByWeek(week.number);

              return (
                <details
                  key={week.number}
                  className="group rounded-2xl border border-[#DDD7CB] bg-white p-5"
                >
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-[#31583F]">
                          {week.title}
                        </p>

                        <h3 className="mt-2 text-xl font-extrabold text-[#263B30]">
                          {weekRecipes.length} Easy Dinners
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F3ED] text-xl text-[#C62820] group-open:rotate-45"
                      >
                        +
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[#625E57]">
                      {week.description}
                    </p>
                  </summary>

                  <div className="mt-5 border-t border-[#DDD7CB] pt-5">
                    <div className="grid gap-2">
                      {weekRecipes.map((recipe) => {
                        // A recipe becomes available automatically
                        // when its full details are registered.
                        const isAvailable = Boolean(
                          recipeDetails[recipe.id]
                        );

                        const content = (
                          <>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#C62820]">
                              {recipe.day}
                            </span>

                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-bold text-[#263B30]">
                                {recipe.title}
                              </p>

                              <p className="mt-1 text-xs text-[#625E57]">
                                {recipe.minutes} mins ·{" "}
                                {recipe.servings} servings
                              </p>
                            </div>

                            <span
                              className={`shrink-0 text-xs font-bold ${
                                isAvailable
                                  ? "text-[#C62820]"
                                  : "text-[#625E57]"
                              }`}
                            >
                              {isAvailable
                                ? "View Recipe →"
                                : "Soon"}
                            </span>
                          </>
                        );

                        if (isAvailable) {
                          return (
                            <Link
                              key={recipe.id}
                              href={`/cookbooks/four-weeks/${recipe.id}`}
                              className="flex items-center gap-3 rounded-xl border border-transparent bg-[#F7F3ED] px-4 py-3 transition-all hover:border-[#C62820] hover:bg-[#FFF8F3] focus-visible:outline-2 focus-visible:outline-[#C62820]"
                            >
                              {content}
                            </Link>
                          );
                        }

                        return (
                          <div
                            key={recipe.id}
                            className="flex items-center gap-3 rounded-xl bg-[#F7F3ED] px-4 py-3"
                          >
                            {content}
                          </div>
                        );
                      })}
                    </div>

                    <p className="mt-4 text-xs text-[#625E57]">
                      Weekly shopping list — coming soon.
                    </p>
                  </div>
                </details>
              );
            })}
          </div>
        </section>

        <div className="rounded-2xl border border-[#DDD7CB] bg-[#FFFDF8] p-6 text-center">
          <h2 className="text-xl font-extrabold text-[#263B30]">
            Your cooking, your way. 🍅
          </h2>

          <p className="mt-3 text-sm text-[#625E57]">
            Follow the four-week plan or choose recipes
            in whichever order suits you.
          </p>
        </div>
      </div>
    </main>
  );
}

export default function FourWeeksPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7F3ED] px-5 py-20">
          <p className="text-center font-bold text-[#263B30]">
            Getting your cookbook ready...
          </p>
        </main>
      }
    >
      <ProtectedFourWeeksContent />
    </Suspense>
  );
}

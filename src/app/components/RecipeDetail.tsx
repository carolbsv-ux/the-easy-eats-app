
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Recipe } from "@/data/recipes";
import type {
  RecipeDetails,
  RecipeIngredient,
} from "@/data/recipe-details";

type Props = {
  recipe: Recipe;
  details: RecipeDetails;
};

type ServingCount = 1 | 2 | 3 | 4 | 5;

const servingOptions: ServingCount[] = [1, 2, 3, 4, 5];

function formatNumber(value: number): string {
  const rounded = Math.round(value * 4) / 4;
  const whole = Math.floor(rounded);
  const fraction = Math.round((rounded - whole) * 4);
  const symbols = ["", "¼", "½", "¾"];

  return fraction === 0
    ? String(whole)
    : `${whole || ""}${symbols[fraction]}`;
}

function formatIngredient(
  ingredient: RecipeIngredient,
  servings: ServingCount
): string {
  if (
    ingredient.amountForFour === undefined ||
    !ingredient.unit
  ) {
    return ingredient.note || "To taste";
  }

  const amount =
    (ingredient.amountForFour * servings) / 4;

  if (
    ingredient.unit === "g" ||
    ingredient.unit === "ml"
  ) {
    return `${Number(amount.toFixed(2))}${ingredient.unit}`;
  }

  const quantity = formatNumber(amount);

  const singular: Record<string, string> = {
    breasts: "breast",
    cloves: "clove",
    peppers: "pepper",
    sausages: "sausage",
    onions: "onion",
    potatoes: "potato",
    tins: "tin",
    fillets: "fillet",
    carrots: "carrot",
    pieces: "piece",
    "spring onions": "spring onion",
    heads: "head",
    sachets: "sachet",
    tortillas: "tortilla",
    wraps: "wrap",
    handfuls: "handful",
    leeks: "leek",
    limes: "lime",
    lemons: "lemon",
    avocados: "avocado",
    cucumbers: "cucumber",
    courgettes: "courgette",
  };

  const matchingPlural = Object.keys(singular).find(
    (plural) => singular[plural] === ingredient.unit
  );
  const pluralUnit = matchingPlural ?? ingredient.unit;
  const unit =
    amount <= 1
      ? singular[pluralUnit] ?? pluralUnit
      : pluralUnit;

  return `${quantity} ${unit}`;
}

// Only scale notes that explicitly give an approximate total weight
// for the original four servings, never pack sizes such as "400g per tin".
function formatIngredientNote(
  ingredient: RecipeIngredient,
  servings: ServingCount
): string {
  const note = ingredient.note ?? "";
  const approxWeight = note.match(
    /^(?:approx\.?|about)\s*(\d+(?:\.\d+)?)\s*g(?:\s*for\s*4)?$/i
  );
  if (approxWeight) {
    return `Approx. ${Number((Number(approxWeight[1]) * servings / 4).toFixed(2))}g`;
  }
  return note;
}

export default function RecipeDetail({
  recipe,
  details,
}: Props) {
  const [servings, setServings] =
    useState<ServingCount>(4);

  const [checked, setChecked] =
    useState<number[]>([]);

  const [completedSteps, setCompletedSteps] =
    useState<number[]>([]);

  const imageRoot = `/recipes/${recipe.id}`;

  const isLongTitle =
    recipe.id === "mediterranean-chicken-veg-traybake";

  function toggleIngredient(index: number) {
    setChecked((current) =>
      current.includes(index)
        ? current.filter((value) => value !== index)
        : [...current, index]
    );
  }

  function toggleStep(index: number) {
    setCompletedSteps((current) =>
      current.includes(index)
        ? current.filter((value) => value !== index)
        : [...current, index]
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F3ED] pb-16">
      <div className="mx-auto max-w-6xl px-4 pt-7 sm:px-7">
        <Link
          href="/cookbooks/four-weeks"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#31583F] hover:underline"
        >
          ← Back to your four weeks
        </Link>

        {/* HERO */}
        <section className="mt-7 overflow-hidden rounded-[30px] bg-[#FFFDF8] shadow-[0_12px_42px_rgba(38,59,48,0.07)]">
          <div className="grid min-w-0 md:grid-cols-2">
            <div className="flex min-w-0 flex-col justify-center p-7 sm:p-10 md:p-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#31583F]">
                Week {recipe.week} · Day {recipe.day}
              </p>

              <h1
                className={`mt-5 min-w-0 max-w-full font-serif font-bold leading-[1.08] tracking-tight text-[#263B30] [overflow-wrap:anywhere] ${
                  isLongTitle
                    ? "text-[clamp(2.15rem,4vw,3.5rem)]"
                    : "text-[clamp(2.6rem,5vw,4.7rem)]"
                }`}
              >
                {recipe.title}
              </h1>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#C62820]" />

              <p className="mt-6 max-w-md text-base leading-7 text-[#625E57]">
                {details.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full bg-[#E4EDE6] px-4 py-2 text-sm font-bold text-[#263B30]">
                  ◷ {recipe.minutes} mins
                </span>

                <span className="rounded-full bg-[#E4EDE6] px-4 py-2 text-sm font-bold text-[#263B30]">
                  Easy
                </span>

                <span className="rounded-full bg-[#E4EDE6] px-4 py-2 text-sm font-bold text-[#263B30]">
                  {servings}{" "}
                  {servings === 1 ? "serving" : "servings"}
                </span>
              </div>
            </div>

            <div className="relative min-h-[300px] min-w-0 bg-[#EEE8DC] sm:min-h-[420px]">
              <Image
                src={`${imageRoot}/hero.webp`}
                alt={recipe.title}
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* INGREDIENTS */}
        <section className="mt-10 rounded-[30px] border border-[#E6DFD2] bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C62820]">
                Everything you need
              </p>

              <h2 className="mt-2 font-serif text-4xl font-bold text-[#263B30]">
                Ingredients
              </h2>

              <p className="mt-2 text-sm text-[#625E57]">
                Choose your servings and tick off
                ingredients as you go.
              </p>
            </div>

            <div className="w-full sm:w-auto">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#31583F]">
                Cooking for
              </p>

              <div
                role="group"
                aria-label="Number of servings"
                className="grid grid-cols-5 gap-1 rounded-2xl bg-[#F7F3ED] p-1.5"
              >
                {servingOptions.map((count) => (
                  <button
                    key={count}
                    type="button"
                    aria-pressed={servings === count}
                    onClick={() => setServings(count)}
                    className={`h-11 min-w-10 rounded-xl text-sm font-extrabold transition-colors ${
                      servings === count
                        ? "bg-[#263B30] text-white shadow-sm"
                        : "bg-white text-[#31583F] hover:bg-[#E4EDE6]"
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {details.ingredients.map((ingredient, index) => {
              const isChecked = checked.includes(index);

              return (
                <button
                  key={`${ingredient.name}-${index}`}
                  type="button"
                  aria-pressed={isChecked}
                  onClick={() => toggleIngredient(index)}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all ${
                    isChecked
                      ? "border-[#31583F] bg-[#E4EDE6]"
                      : "border-[#EAE4D9] bg-[#FFFDF8] hover:border-[#31583F]"
                  }`}
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#F7F3ED]">
                    <Image
                      src={`${imageRoot}/ingredient-${index + 1}.webp`}
                      alt={ingredient.name}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 12vw"
                      className={`object-cover ${
                        isChecked ? "opacity-50" : ""
                      }`}
                    />
                  </div>

                  <div className="flex min-h-[116px] flex-1 flex-col items-center p-3 text-center">
                    <p
                      className={`text-sm font-extrabold leading-snug text-[#263B30] ${
                        isChecked ? "line-through" : ""
                      }`}
                    >
                      {ingredient.name}
                    </p>

                    <p className="mt-2 text-sm font-bold text-[#C62820]">
                      {formatIngredient(
                        ingredient,
                        servings
                      )}
                    </p>

                    {ingredient.note &&
                      ingredient.amountForFour !== undefined && (
                        <p className="mt-1 text-[11px] leading-4 text-[#625E57]">
                          {formatIngredientNote(ingredient, servings)}
                        </p>
                      )}
                  </div>

                  <span
                    className={`absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border text-sm font-bold shadow-sm ${
                      isChecked
                        ? "border-[#31583F] bg-[#31583F] text-white"
                        : "border-[#DDD7CB] bg-white text-[#31583F]"
                    }`}
                  >
                    {isChecked ? "✓" : ""}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <p className="text-xs text-[#625E57]">
              {checked.length} of{" "}
              {details.ingredients.length} ingredients
              checked
            </p>

            {checked.length > 0 && (
              <button
                type="button"
                onClick={() => setChecked([])}
                className="text-xs font-bold text-[#31583F] underline"
              >
                Clear checks
              </button>
            )}
          </div>

          <p className="mt-3 text-xs text-[#625E57]">
            Quantities are scaled from the original
            recipe for four. Adjust whole ingredients
            to suit your cooking.
          </p>
        </section>

        {/* COOKING STEPS */}
        <section className="mt-12">
          <div className="mb-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C62820]">
              Your cooking guide
            </p>

            <h2 className="mt-2 font-serif text-4xl font-bold text-[#263B30]">
              Step by step
            </h2>

            <p className="mt-2 text-sm text-[#625E57]">
              Follow along and mark each step as done.
            </p>
          </div>

          <div className="space-y-4">
            {details.steps.map((step, index) => {
              const completed =
                completedSteps.includes(index);

              return (
                <article
                  key={`${step.title}-${index}`}
                  className={`overflow-hidden rounded-[24px] border bg-white shadow-sm ${
                    completed
                      ? "border-[#B8D2BE]"
                      : "border-[#E6DFD2]"
                  }`}
                >
                  <div className="grid sm:grid-cols-[240px_1fr]">
                    <div className="relative h-52 bg-[#EEE8DC] sm:h-full sm:min-h-[190px]">
                      <Image
                        src={`${imageRoot}/step-${index + 1}.webp`}
                        alt={`Step ${index + 1}: ${step.title}`}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-center p-5 sm:p-7">
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white ${
                            completed
                              ? "bg-[#31583F]"
                              : "bg-[#C62820]"
                          }`}
                        >
                          {completed ? "✓" : index + 1}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h3 className="font-serif text-2xl font-bold text-[#263B30]">
                            {step.title}
                          </h3>

                          <p className="mt-3 text-sm leading-7 text-[#625E57]">
                            {step.instruction}
                          </p>

                          <button
                            type="button"
                            onClick={() => toggleStep(index)}
                            aria-pressed={completed}
                            className={`mt-5 rounded-full px-5 py-2.5 text-xs font-bold transition-colors ${
                              completed
                                ? "bg-[#E4EDE6] text-[#31583F]"
                                : "bg-[#263B30] text-white hover:bg-[#31583F]"
                            }`}
                          >
                            {completed
                              ? "✓ Step completed"
                              : "Mark as done"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-5 text-right text-sm font-bold text-[#31583F]">
            {completedSteps.length} of{" "}
            {details.steps.length} steps completed
          </p>
        </section>

        {/* TIPS */}
        <section className="mt-10 rounded-[28px] bg-[#E8ECDD] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F9DC90] text-3xl">
              💡
            </span>

            <div>
              <h2 className="font-serif text-3xl font-bold text-[#263B30]">
                A little kitchen wisdom
              </h2>

              <ul className="mt-5 space-y-3">
                {details.tips.map((tip, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-7 text-[#263B30]"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#C62820]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="mt-10 text-center">
          <Link
            href="/cookbooks/four-weeks"
            className="inline-flex rounded-full border-2 border-[#31583F] px-7 py-3 text-sm font-bold text-[#31583F] hover:bg-[#E4EDE6]"
          >
            ← Back to all recipes
          </Link>
        </div>

        <p className="mt-8 text-center text-xs text-[#625E57]">
          The Easy Eats Club · Good food. Less fuss.
          More time for you.
        </p>
      </div>
    </main>
  );
}

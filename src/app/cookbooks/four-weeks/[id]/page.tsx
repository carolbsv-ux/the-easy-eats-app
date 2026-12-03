
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { hasCookbookAccess } from "@/lib/cookbook-access";
import { getRecipeById } from "@/data/recipes";
import { getRecipeDetails } from "@/data/recipe-details";
import RecipeDetail from "@/app/components/RecipeDetail";

type PageProps = {
  params: Promise<{ id: string }>;
};

async function ProtectedRecipe({
  params,
}: PageProps) {
  const { id } = await params;

  const recipe = getRecipeById(id);
  const details = getRecipeDetails(id);

  if (!recipe || !details) {
    notFound();
  }

  const hasAccess = await hasCookbookAccess("four-weeks");

  if (!hasAccess) {
    redirect("/my-library");
  }

  return (
    <RecipeDetail
      recipe={recipe}
      details={details}
    />
  );
}

export default function RecipePage({
  params,
}: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7F3ED] px-5 py-20">
          <p className="text-center font-bold text-[#263B30]">
            Getting your recipe ready...
          </p>
        </main>
      }
    >
      <ProtectedRecipe params={params} />
    </Suspense>
  );
}

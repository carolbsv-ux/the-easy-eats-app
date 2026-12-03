
export type Recipe = {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  ingredients: {
    name: string;
    quantity: number | null;
    unit: string;
  }[];
  steps: string[];
};

export type Cookbook = {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  recipeCount: number;
  price: number;
  recipes: Recipe[];
};

export const cookbooks: Cookbook[] = [
  {
    id: "four-weeks",
    slug: "four-weeks",
    title: "What's for Dinner? Sorted!",
    description:
      "28 easy dinners organised into four weeks, with weekly shopping lists.",
    image:
      "https://cdn.shopify.com/s/files/1/1103/0436/2821/files/PORTADA_b55f4227-be66-4804-911f-fff77d51c46c.png?v=1796208319",
    recipeCount: 28,
    price: 9.99,
    recipes: [],
  },
  {
    id: "christmas",
    slug: "christmas",
    title: "Christmas Made Easy",
    description:
      "25 festive recipes and a Christmas Meal Planning Kit.",
    image:
      "https://cdn.shopify.com/s/files/1/1103/0436/2821/files/1_PORTADA.png?v=1796208331",
    recipeCount: 25,
    price: 9.99,
    recipes: [],
  },
];

export function getCookbookBySlug(
  slug: string
): Cookbook | undefined {
  return cookbooks.find(
    (cookbook) => cookbook.slug === slug
  );
}

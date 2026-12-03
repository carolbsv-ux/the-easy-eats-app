export type RecipeIngredient = {
  name: string;
  amountForFour?: number;
  unit?: string;
  note?: string;
};

export type RecipeStep = {
  title: string;
  instruction: string;
};

export type RecipeDetails = {
  id: string;
  description: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  tips: string[];
};

// Week 1: original recipe text transcribed from the user's PDF.
// Quantities are based on four servings and scaled by RecipeDetail.
export const recipeDetails: Record<string, RecipeDetails> = {
  "creamy-garlic-chicken-pasta": {
    "id": "creamy-garlic-chicken-pasta",
    "description": "Tender chicken in a rich garlic cream sauce. Ready in 20 minutes with simple ingredients.",
    "ingredients": [
      {
        "name": "Chicken breasts",
        "amountForFour": 2,
        "unit": "breasts",
        "note": "Approx. 300g for 4"
      },
      {
        "name": "Pasta",
        "amountForFour": 300,
        "unit": "g",
        "note": "Any kind"
      },
      {
        "name": "Garlic",
        "amountForFour": 3,
        "unit": "cloves"
      },
      {
        "name": "Cooking cream",
        "amountForFour": 200,
        "unit": "ml",
        "note": "Or single cream"
      },
      {
        "name": "Parmesan",
        "amountForFour": 50,
        "unit": "g",
        "note": "Grated"
      },
      {
        "name": "Olive oil",
        "amountForFour": 1,
        "unit": "tbsp"
      },
      {
        "name": "Salt",
        "note": "To taste"
      },
      {
        "name": "Pepper",
        "note": "To taste"
      }
    ],
    "steps": [
      {
        "title": "Cook the pasta",
        "instruction": "Cook the pasta in salted water according to the packet instructions."
      },
      {
        "title": "Cook the chicken",
        "instruction": "Cut the chicken into bite-sized pieces. Season with salt and pepper. Cook in olive oil for 5–6 minutes, until golden. Remove from the pan and set aside."
      },
      {
        "title": "Add the garlic",
        "instruction": "In the same pan, add the minced garlic and cook for 1 minute, until fragrant."
      },
      {
        "title": "Make the sauce",
        "instruction": "Pour in the cooking cream and add the Parmesan. Stir until smooth. Return the chicken to the pan and let it simmer for 2–3 minutes."
      },
      {
        "title": "Combine and serve",
        "instruction": "Add the cooked pasta and toss everything together. Serve with extra Parmesan and fresh parsley (if you have it)."
      }
    ],
    "tips": [
      "Use leftover cooked chicken to make it even faster.",
      "Add spinach, mushrooms or sun-dried tomatoes for extra flavour.",
      "For a lighter version, use half cream and half milk."
    ]
  },
  "honey-mustard-sausage-traybake": {
    "id": "honey-mustard-sausage-traybake",
    "description": "A simple one-tray dinner with crispy potatoes, sausages and roasted veg. Easy to prep and full of flavour.",
    "ingredients": [
      {
        "name": "Pork sausages",
        "amountForFour": 8,
        "unit": "sausages"
      },
      {
        "name": "Baby potatoes",
        "amountForFour": 700,
        "unit": "g"
      },
      {
        "name": "Peppers",
        "amountForFour": 2,
        "unit": "peppers"
      },
      {
        "name": "Red onion",
        "amountForFour": 1,
        "unit": "onion"
      },
      {
        "name": "Olive oil",
        "amountForFour": 2,
        "unit": "tbsp"
      },
      {
        "name": "Honey",
        "amountForFour": 2,
        "unit": "tbsp"
      },
      {
        "name": "Wholegrain mustard",
        "amountForFour": 1,
        "unit": "tbsp"
      },
      {
        "name": "Salt & pepper",
        "note": "To taste"
      }
    ],
    "steps": [
      {
        "title": "Prep the tray",
        "instruction": "Heat the oven to 200°C. Halve the potatoes, slice the peppers and cut the onion into wedges."
      },
      {
        "title": "Start roasting",
        "instruction": "Put the potatoes and sausages on a tray. Drizzle with 1 tbsp olive oil, season, and roast for 15 minutes."
      },
      {
        "title": "Add the veg",
        "instruction": "Add the peppers and onion. Toss with the remaining olive oil and roast for 10 more minutes."
      },
      {
        "title": "Add the glaze",
        "instruction": "Mix the honey and mustard. Spoon over the sausages and veg, then roast for 10 minutes more."
      },
      {
        "title": "Serve",
        "instruction": "Serve hot straight from the tray. Great on its own or with a spoon of gravy."
      }
    ],
    "tips": [
      "Use chicken sausages if you prefer.",
      "Add carrots or courgette if you have them.",
      "Leftovers are great for lunch the next day."
    ]
  },
  "creamy-tomato-butter-bean-skillet": {
    "id": "creamy-tomato-butter-bean-skillet",
    "description": "A simple, hearty and flavourful dinner with butter beans in a creamy tomato sauce, spinach and Italian herbs. Ready in 25 minutes.",
    "ingredients": [
      {
        "name": "Butter beans",
        "amountForFour": 2,
        "unit": "tins",
        "note": "2 × 400g tins, drained"
      },
      {
        "name": "Chopped tomatoes",
        "amountForFour": 400,
        "unit": "g",
        "note": "1 tin"
      },
      {
        "name": "Onion",
        "amountForFour": 1,
        "unit": "onion"
      },
      {
        "name": "Garlic",
        "amountForFour": 2,
        "unit": "cloves"
      },
      {
        "name": "Spinach",
        "amountForFour": 150,
        "unit": "g"
      },
      {
        "name": "Cooking cream",
        "amountForFour": 200,
        "unit": "ml",
        "note": "Or single cream"
      },
      {
        "name": "Parmesan",
        "amountForFour": 50,
        "unit": "g",
        "note": "Grated"
      },
      {
        "name": "Italian herbs",
        "amountForFour": 1,
        "unit": "tsp"
      },
      {
        "name": "Chilli flakes",
        "amountForFour": 0.5,
        "unit": "tsp",
        "note": "Optional"
      }
    ],
    "steps": [
      {
        "title": "Sauté the onion",
        "instruction": "Heat a little olive oil in a large pan and cook the chopped onion for 3–4 minutes until soft. Add the minced garlic and cook for 1 minute."
      },
      {
        "title": "Add tomatoes and beans",
        "instruction": "Add the chopped tomatoes, butter beans, Italian herbs and chilli flakes (if using). Stir and let it simmer for 8–10 minutes."
      },
      {
        "title": "Add the spinach",
        "instruction": "Stir in the spinach and cook for 2–3 minutes until wilted."
      },
      {
        "title": "Add the cream",
        "instruction": "Pour in the cooking cream and stir well. Let it simmer for 3–5 minutes until the sauce is creamy and slightly thickened. Season with salt and pepper."
      },
      {
        "title": "Finish and serve",
        "instruction": "Top with grated Parmesan and a little extra chilli flakes or fresh basil if you like. Serve immediately with crusty bread, rice or on its own."
      }
    ],
    "tips": [
      "Use canned butter beans for convenience – they’re creamy and delicious.",
      "Add a handful of sun-dried tomatoes for extra flavour.",
      "Serve with crusty bread to soak up the sauce."
    ]
  },
  "tuna-sweetcorn-jacket-potatoes": {
    "id": "tuna-sweetcorn-jacket-potatoes",
    "description": "A simple, filling dinner made with everyday staples. Creamy tuna, sweetcorn and melted cheese on fluffy jacket potatoes.",
    "ingredients": [
      {
        "name": "Medium potatoes",
        "amountForFour": 4,
        "unit": "potatoes"
      },
      {
        "name": "Tuna",
        "amountForFour": 2,
        "unit": "tins"
      },
      {
        "name": "Sweetcorn",
        "amountForFour": 1,
        "unit": "tin"
      },
      {
        "name": "Mayonnaise",
        "amountForFour": 4,
        "unit": "tbsp"
      },
      {
        "name": "Cheddar",
        "amountForFour": 100,
        "unit": "g",
        "note": "Grated"
      },
      {
        "name": "Spring onions",
        "amountForFour": 2,
        "unit": "spring onions"
      },
      {
        "name": "Salt",
        "note": "To taste"
      },
      {
        "name": "Pepper",
        "note": "To taste"
      }
    ],
    "steps": [
      {
        "title": "Cook the potatoes",
        "instruction": "Microwave the potatoes for 10–12 minutes, turning halfway, until soft."
      },
      {
        "title": "Make the filling",
        "instruction": "Mix the tuna, sweetcorn, mayo and chopped spring onions in a bowl."
      },
      {
        "title": "Split and fluff",
        "instruction": "Cut the potatoes open and fluff up the middle with a fork."
      },
      {
        "title": "Fill and top",
        "instruction": "Spoon in the tuna mixture and sprinkle over the cheddar."
      },
      {
        "title": "Melt and serve",
        "instruction": "Grill for 3–5 minutes until the cheese melts. Season and serve."
      }
    ],
    "tips": [
      "Use leftover roast chicken instead of tuna if you like.",
      "Add a few frozen peas to the filling for extra veg.",
      "Serve with a simple side salad if you have one."
    ]
  },
  "teriyaki-salmon-bowls": {
    "id": "teriyaki-salmon-bowls",
    "description": "A fresh, flavourful and balanced dinner ready in 20 minutes.",
    "ingredients": [
      {
        "name": "Salmon fillets",
        "amountForFour": 4,
        "unit": "fillets",
        "note": "About 600g"
      },
      {
        "name": "Rice",
        "amountForFour": 300,
        "unit": "g",
        "note": "Any kind"
      },
      {
        "name": "Carrots",
        "amountForFour": 2,
        "unit": "carrots"
      },
      {
        "name": "Cucumber",
        "amountForFour": 1,
        "unit": "cucumber"
      },
      {
        "name": "Avocado",
        "amountForFour": 1,
        "unit": "avocado"
      },
      {
        "name": "Teriyaki sauce",
        "amountForFour": 4,
        "unit": "tbsp"
      },
      {
        "name": "Sesame seeds",
        "amountForFour": 1,
        "unit": "tbsp",
        "note": "Optional"
      },
      {
        "name": "Spring onions",
        "amountForFour": 2,
        "unit": "spring onions",
        "note": "Optional"
      }
    ],
    "steps": [
      {
        "title": "Cook the rice",
        "instruction": "Cook the rice according to the packet instructions."
      },
      {
        "title": "Cook the salmon",
        "instruction": "Heat a little oil in a pan over medium heat. Cook the salmon for 3–4 minutes per side until cooked through. In the last minute, add the teriyaki sauce and let it glaze."
      },
      {
        "title": "Prep the veggies",
        "instruction": "While the salmon cooks, peel and grate the carrots, slice the cucumber and avocado, and chop the spring onions (if using)."
      },
      {
        "title": "Assemble",
        "instruction": "Divide the rice between bowls and add the salmon and vegetables on top."
      },
      {
        "title": "Finish and serve",
        "instruction": "Sprinkle with sesame seeds and spring onions (if using)."
      }
    ],
    "tips": [
      "Use pre-cut vegetables to save time.",
      "Swap the salmon for chicken or tofu.",
      "Add a handful of edamame or spinach for extra greens."
    ]
  },
  "mediterranean-chicken-veg-traybake": {
    "id": "mediterranean-chicken-veg-traybake",
    "description": "Colourful, healthy and full of flavour. Minimal prep, maximum taste.",
    "ingredients": [
      {
        "name": "Chicken thighs or breasts",
        "amountForFour": 4,
        "unit": "pieces",
        "note": "About 600g"
      },
      {
        "name": "Cherry tomatoes",
        "amountForFour": 250,
        "unit": "g"
      },
      {
        "name": "Red pepper",
        "amountForFour": 1,
        "unit": "pepper"
      },
      {
        "name": "Courgette",
        "amountForFour": 1,
        "unit": "courgette"
      },
      {
        "name": "Red onion",
        "amountForFour": 1,
        "unit": "onion"
      },
      {
        "name": "Olive oil",
        "amountForFour": 2,
        "unit": "tbsp"
      },
      {
        "name": "Dried oregano",
        "amountForFour": 1,
        "unit": "tsp"
      },
      {
        "name": "Feta cheese",
        "amountForFour": 100,
        "unit": "g"
      }
    ],
    "steps": [
      {
        "title": "Prep the veg",
        "instruction": "Chop the tomatoes, pepper, courgette and onion."
      },
      {
        "title": "Add to tray",
        "instruction": "Place the chicken and vegetables on a baking tray. Drizzle with olive oil and sprinkle with oregano, salt and pepper."
      },
      {
        "title": "Bake",
        "instruction": "Cook in a preheated oven at 200°C for 20–25 minutes, until the chicken is cooked through and the veg is tender."
      },
      {
        "title": "Add feta",
        "instruction": "Remove from the oven and sprinkle over the feta cheese."
      },
      {
        "title": "Serve",
        "instruction": "Divide into plates and enjoy."
      }
    ],
    "tips": [
      "Use any vegetables you have (e.g. broccoli, peppers, mushrooms).",
      "For extra flavour, add a squeeze of lemon juice before serving.",
      "Works great with chicken thighs (more flavour) or breasts (leaner)."
    ]
  },
  "chickpea-spinach-curry": {
    "id": "chickpea-spinach-curry",
    "description": "A warm, cosy and nutritious dinner ready in 20 minutes.",
    "ingredients": [
      {
        "name": "Chickpeas",
        "amountForFour": 2,
        "unit": "tins",
        "note": "2 × 400g tins"
      },
      {
        "name": "Chopped tomatoes",
        "amountForFour": 1,
        "unit": "tin",
        "note": "400g"
      },
      {
        "name": "Spinach",
        "amountForFour": 150,
        "unit": "g"
      },
      {
        "name": "Onion",
        "amountForFour": 1,
        "unit": "onion"
      },
      {
        "name": "Garlic",
        "amountForFour": 2,
        "unit": "cloves"
      },
      {
        "name": "Curry powder",
        "amountForFour": 2,
        "unit": "tsp"
      },
      {
        "name": "Natural yoghurt",
        "amountForFour": 100,
        "unit": "ml",
        "note": "Optional"
      },
      {
        "name": "Fresh coriander",
        "note": "Optional"
      }
    ],
    "steps": [
      {
        "title": "Sauté the onion",
        "instruction": "Heat a little oil in a large pan. Cook the chopped onion for 2–3 minutes, then add the garlic and cook for 1 minute."
      },
      {
        "title": "Add the base",
        "instruction": "Stir in the curry powder, chopped tomatoes and chickpeas. Bring to a simmer."
      },
      {
        "title": "Add the spinach",
        "instruction": "Cook for 3–4 minutes until the spinach wilts and everything is heated through."
      },
      {
        "title": "Finish",
        "instruction": "Season to taste. Stir through a splash of yoghurt if using."
      },
      {
        "title": "Serve",
        "instruction": "Serve with rice or naan and top with fresh coriander."
      }
    ],
    "tips": [
      "Use frozen spinach to save time.",
      "Add extra vegetables like peppers or courgette.",
      "For more protein, serve with quinoa instead of rice."
    ]
  }
};

export function getRecipeDetails(id: string): RecipeDetails | undefined {
  return recipeDetails[id];
}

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

// Recipe text transcribed from the user's PDF.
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
  },

  // WEEKS 2–4: transcribed from the existing dinner plan.
  "spicy-prawn-stir-fry": {
    "id": "spicy-prawn-stir-fry",
    "description": "A speedy, colourful prawn and noodle stir-fry with a sweet soy glaze.",
    "ingredients": [
      {
        "name": "Raw king prawns",
        "amountForFour": 300,
        "unit": "g"
      },
      {
        "name": "Noodles",
        "amountForFour": 200,
        "unit": "g"
      },
      {
        "name": "Red pepper",
        "amountForFour": 1,
        "unit": "peppers"
      },
      {
        "name": "Broccoli",
        "amountForFour": 1,
        "unit": "heads"
      },
      {
        "name": "Garlic",
        "amountForFour": 2,
        "unit": "cloves"
      },
      {
        "name": "Soy sauce",
        "amountForFour": 3,
        "unit": "tbsp"
      },
      {
        "name": "Honey",
        "amountForFour": 1,
        "unit": "tbsp"
      },
      {
        "name": "Oil",
        "amountForFour": 1,
        "unit": "tbsp"
      }
    ],
    "steps": [
      {
        "title": "Cook the noodles",
        "instruction": "Cook the noodles according to the packet instructions, then drain."
      },
      {
        "title": "Cook the prawns",
        "instruction": "Heat the oil in a pan and cook the prawns for 2–3 minutes until pink and cooked through. Remove and set aside."
      },
      {
        "title": "Cook the veg",
        "instruction": "Stir-fry the broccoli and red pepper for 4–5 minutes. Add the garlic for the last minute."
      },
      {
        "title": "Add the sauce",
        "instruction": "Return the prawns to the pan, add the soy sauce and honey, and stir well."
      },
      {
        "title": "Finish and serve",
        "instruction": "Toss through the noodles and serve straight away."
      }
    ],
    "tips": [
      "Use microwave noodles to save even more time.",
      "Add chilli flakes if you like a bit of heat.",
      "Swap prawns for chicken if preferred."
    ]
  },
  "chicken-fajitas": {
    "id": "chicken-fajitas",
    "description": "Golden chicken, colourful peppers and warm tortillas with all your favourite toppings.",
    "ingredients": [
      {
        "name": "Chicken breast",
        "amountForFour": 600,
        "unit": "g"
      },
      {
        "name": "Mixed peppers",
        "amountForFour": 3,
        "unit": "peppers"
      },
      {
        "name": "Onion",
        "amountForFour": 1,
        "unit": "onions"
      },
      {
        "name": "Fajita seasoning",
        "amountForFour": 1,
        "unit": "sachets"
      },
      {
        "name": "Tortillas",
        "amountForFour": 8,
        "unit": "tortillas"
      },
      {
        "name": "Sour cream",
        "amountForFour": 150,
        "unit": "g"
      },
      {
        "name": "Avocado",
        "amountForFour": 1,
        "unit": "avocados"
      },
      {
        "name": "Lime",
        "amountForFour": 1,
        "unit": "limes"
      }
    ],
    "steps": [
      {
        "title": "Slice everything",
        "instruction": "Slice the chicken, peppers and onion into strips."
      },
      {
        "title": "Cook the chicken",
        "instruction": "Fry the chicken in a hot pan for 5–6 minutes until golden."
      },
      {
        "title": "Add the veg",
        "instruction": "Add the peppers, onion and fajita seasoning. Cook for 5 minutes, until the chicken is cooked through."
      },
      {
        "title": "Warm the tortillas",
        "instruction": "Warm the tortillas in a pan or the microwave."
      },
      {
        "title": "Build and serve",
        "instruction": "Fill the tortillas with the chicken mixture and top with sour cream, avocado and lime."
      }
    ],
    "tips": [
      "Use pre-sliced peppers to save time.",
      "Chicken thighs work well too.",
      "Add grated cheese if you have some."
    ]
  },
  "lentil-veg-curry": {
    "id": "lentil-veg-curry",
    "description": "A comforting, creamy lentil and vegetable curry with a simple coconut sauce.",
    "ingredients": [
      {
        "name": "Onion",
        "amountForFour": 1,
        "unit": "onions"
      },
      {
        "name": "Garlic",
        "amountForFour": 2,
        "unit": "cloves"
      },
      {
        "name": "Red pepper",
        "amountForFour": 1,
        "unit": "peppers"
      },
      {
        "name": "Curry powder",
        "amountForFour": 1,
        "unit": "tbsp"
      },
      {
        "name": "Chopped tomatoes",
        "amountForFour": 1,
        "unit": "tins",
        "note": "400g per tin"
      },
      {
        "name": "Lentils",
        "amountForFour": 1,
        "unit": "tins",
        "note": "400g per tin"
      },
      {
        "name": "Spinach",
        "amountForFour": 150,
        "unit": "g"
      },
      {
        "name": "Coconut milk",
        "amountForFour": 200,
        "unit": "ml"
      }
    ],
    "steps": [
      {
        "title": "Cook the onion",
        "instruction": "Fry the chopped onion for 2–3 minutes, then add the garlic."
      },
      {
        "title": "Add the pepper",
        "instruction": "Stir in the chopped red pepper and curry powder."
      },
      {
        "title": "Add the base",
        "instruction": "Add the chopped tomatoes, lentils and coconut milk."
      },
      {
        "title": "Simmer",
        "instruction": "Cook for 12–15 minutes until thickened, then stir in the spinach."
      },
      {
        "title": "Serve",
        "instruction": "Serve hot on its own or with rice or naan."
      }
    ],
    "tips": [
      "Use microwave rice or naan to make it even easier.",
      "Add chickpeas or extra veg if you have them.",
      "Great for leftovers the next day."
    ]
  },
  "beef-broccoli-noodles": {
    "id": "beef-broccoli-noodles",
    "description": "Tender beef, crisp broccoli and noodles tossed in a savoury sweet soy sauce.",
    "ingredients": [
      {
        "name": "Beef strips",
        "amountForFour": 400,
        "unit": "g",
        "note": "Lean, e.g. sirloin"
      },
      {
        "name": "Noodles",
        "amountForFour": 300,
        "unit": "g",
        "note": "Egg or udon"
      },
      {
        "name": "Broccoli",
        "amountForFour": 1,
        "unit": "heads",
        "note": "Large"
      },
      {
        "name": "Garlic",
        "amountForFour": 3,
        "unit": "cloves"
      },
      {
        "name": "Soy sauce",
        "amountForFour": 4,
        "unit": "tbsp"
      },
      {
        "name": "Honey",
        "amountForFour": 1,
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
        "title": "Cook the noodles",
        "instruction": "Cook the noodles according to the packet instructions. Drain and set aside."
      },
      {
        "title": "Cook the beef",
        "instruction": "Heat a little oil in a large pan over high heat. Add the beef strips and cook for 2–3 minutes until browned. Remove from the pan and set aside."
      },
      {
        "title": "Stir-fry the broccoli",
        "instruction": "In the same pan, add the broccoli and minced garlic. Stir-fry for 3–4 minutes until tender-crisp."
      },
      {
        "title": "Add the sauce",
        "instruction": "Return the beef to the pan, add the cooked noodles, soy sauce and honey. Toss everything together and cook for 1–2 minutes."
      },
      {
        "title": "Serve",
        "instruction": "Divide into bowls and top with sesame seeds and chopped spring onions if using."
      }
    ],
    "tips": [
      "Use flank steak or sirloin for the best texture.",
      "Add extra vegetables like peppers, carrots or mushrooms.",
      "Swap the noodles for rice if you prefer."
    ]
  },
  "caprese-chicken": {
    "id": "caprese-chicken",
    "description": "Juicy chicken with soft cherry tomatoes, melted mozzarella and fresh basil.",
    "ingredients": [
      {
        "name": "Chicken breasts",
        "amountForFour": 4,
        "unit": "breasts",
        "note": "About 600g"
      },
      {
        "name": "Cherry tomatoes",
        "amountForFour": 250,
        "unit": "g"
      },
      {
        "name": "Mozzarella",
        "amountForFour": 125,
        "unit": "g",
        "note": "Fresh"
      },
      {
        "name": "Fresh basil",
        "amountForFour": 1,
        "unit": "handfuls"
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
        "name": "Salt & pepper",
        "note": "To taste"
      }
    ],
    "steps": [
      {
        "title": "Cook the chicken",
        "instruction": "Heat 1 tbsp of olive oil in a large pan over medium-high heat. Season the chicken with salt, pepper and oregano and cook for 4–5 minutes per side until golden."
      },
      {
        "title": "Add the tomatoes",
        "instruction": "Add the cherry tomatoes to the pan and cook for 5–7 minutes, stirring occasionally, until they start to soften and release their juices."
      },
      {
        "title": "Add the mozzarella",
        "instruction": "Place the mozzarella slices on top of the chicken, cover with a lid and cook for 2–3 minutes until the cheese melts and the chicken is cooked through."
      },
      {
        "title": "Add the basil",
        "instruction": "Turn off the heat and add fresh basil (torn or chopped) over the chicken and tomatoes."
      },
      {
        "title": "Serve",
        "instruction": "Serve warm, with a side salad, rice or crusty bread to soak up the delicious sauce."
      }
    ],
    "tips": [
      "Use chicken thighs if you prefer.",
      "Add a drizzle of balsamic glaze for extra flavour.",
      "Serve with pasta, rice or a simple green salad."
    ]
  },
  "fish-tacos-with-slaw": {
    "id": "fish-tacos-with-slaw",
    "description": "Golden white fish, crunchy colourful slaw and a fresh lime yoghurt sauce in soft tortillas.",
    "ingredients": [
      {
        "name": "White fish fillets",
        "amountForFour": 4,
        "unit": "fillets",
        "note": "About 500g"
      },
      {
        "name": "Small tortillas",
        "amountForFour": 8,
        "unit": "tortillas",
        "note": "Corn or flour"
      },
      {
        "name": "Red cabbage",
        "amountForFour": 150,
        "unit": "g",
        "note": "Shredded"
      },
      {
        "name": "Carrot",
        "amountForFour": 1,
        "unit": "carrots",
        "note": "Grated"
      },
      {
        "name": "Natural yoghurt",
        "amountForFour": 100,
        "unit": "g"
      },
      {
        "name": "Lime",
        "amountForFour": 1,
        "unit": "limes"
      },
      {
        "name": "Fresh coriander",
        "note": "Optional"
      },
      {
        "name": "Paprika",
        "amountForFour": 1,
        "unit": "tsp",
        "note": "Or taco seasoning"
      }
    ],
    "steps": [
      {
        "title": "Season the fish",
        "instruction": "Pat the fish dry. Rub with paprika, a pinch of salt and pepper. Heat a little oil in a pan over medium-high heat."
      },
      {
        "title": "Cook the fish",
        "instruction": "Cook the fish for 3–4 minutes per side until golden and cooked through. Remove from the pan and flake into large pieces."
      },
      {
        "title": "Make the slaw",
        "instruction": "In a bowl, mix the shredded cabbage, carrot, a squeeze of lime juice, a pinch of salt and some chopped coriander if using."
      },
      {
        "title": "Make the sauce",
        "instruction": "Mix the yoghurt with lime juice, a pinch of salt and chopped coriander if using."
      },
      {
        "title": "Assemble and serve",
        "instruction": "Warm the tortillas, add the flaked fish, top with slaw and drizzle with the lime yoghurt sauce. Serve with extra lime and coriander."
      }
    ],
    "tips": [
      "Use any firm white fish, such as cod, haddock or sea bass.",
      "Make it spicier with chilli flakes or hot sauce.",
      "Add sliced avocado or a few cherry tomatoes for extra flavour."
    ]
  },
  "mediterranean-orzo-salad": {
    "id": "mediterranean-orzo-salad",
    "description": "A fresh orzo salad with juicy tomatoes, cucumber, feta, olives and lemon dressing.",
    "ingredients": [
      {
        "name": "Orzo",
        "amountForFour": 300,
        "unit": "g"
      },
      {
        "name": "Cherry tomatoes",
        "amountForFour": 250,
        "unit": "g"
      },
      {
        "name": "Cucumber",
        "amountForFour": 1,
        "unit": "cucumbers"
      },
      {
        "name": "Feta",
        "amountForFour": 100,
        "unit": "g"
      },
      {
        "name": "Olives",
        "amountForFour": 50,
        "unit": "g"
      },
      {
        "name": "Olive oil",
        "amountForFour": 2,
        "unit": "tbsp"
      },
      {
        "name": "Lemon",
        "amountForFour": 1,
        "unit": "lemons"
      },
      {
        "name": "Dried oregano",
        "amountForFour": 1,
        "unit": "tsp"
      }
    ],
    "steps": [
      {
        "title": "Cook the orzo",
        "instruction": "Cook the orzo according to the packet instructions, then drain."
      },
      {
        "title": "Prep the veg",
        "instruction": "Halve the tomatoes and dice the cucumber."
      },
      {
        "title": "Combine",
        "instruction": "Add the orzo, tomatoes, cucumber, olives and crumbled feta to a large bowl."
      },
      {
        "title": "Dress",
        "instruction": "Drizzle with olive oil, squeeze over the lemon and add the oregano."
      },
      {
        "title": "Serve",
        "instruction": "Toss everything together and serve warm or chilled."
      }
    ],
    "tips": [
      "Add chickpeas for extra protein.",
      "Great for lunch the next day.",
      "Add fresh basil or parsley if you have some."
    ]
  },
  "moroccan-beef-couscous": {
    "id": "moroccan-beef-couscous",
    "description": "Fluffy couscous with warmly spiced beef, tender vegetables and chickpeas.",
    "ingredients": [
      {
        "name": "Beef mince",
        "amountForFour": 500,
        "unit": "g",
        "note": "5% fat"
      },
      {
        "name": "Couscous",
        "amountForFour": 250,
        "unit": "g"
      },
      {
        "name": "Courgette",
        "amountForFour": 1,
        "unit": "courgettes"
      },
      {
        "name": "Red pepper",
        "amountForFour": 1,
        "unit": "peppers"
      },
      {
        "name": "Red onion",
        "amountForFour": 1,
        "unit": "onions"
      },
      {
        "name": "Chickpeas",
        "amountForFour": 1,
        "unit": "tins",
        "note": "400g per tin"
      },
      {
        "name": "Ras el hanout",
        "amountForFour": 2,
        "unit": "tsp",
        "note": "Or Moroccan spice mix"
      },
      {
        "name": "Fresh coriander",
        "note": "Optional"
      }
    ],
    "steps": [
      {
        "title": "Prepare the couscous",
        "instruction": "Place the couscous in a bowl and cover with boiling water according to the packet (about 300ml for four servings). Cover and leave for 5 minutes, then fluff with a fork."
      },
      {
        "title": "Cook the beef",
        "instruction": "Heat a little oil in a large pan and cook the beef mince for 5–6 minutes, until browned."
      },
      {
        "title": "Add the vegetables",
        "instruction": "Add the chopped onion, pepper and courgette. Cook for 5–7 minutes until soft."
      },
      {
        "title": "Add spices and chickpeas",
        "instruction": "Stir in the ras el hanout and drained chickpeas. Cook for 2 minutes."
      },
      {
        "title": "Combine and serve",
        "instruction": "Mix the couscous with the beef and vegetables. Top with fresh coriander if using and serve."
      }
    ],
    "tips": [
      "Add a spoon of natural yoghurt on top for extra freshness.",
      "You can swap the beef for lamb mince if you prefer.",
      "Great for meal prep — keeps well in the fridge for 2–3 days."
    ]
  },
  "thai-chicken-noodles": {
    "id": "thai-chicken-noodles",
    "description": "Golden chicken and colourful vegetables tossed with noodles in a creamy peanut and lime sauce.",
    "ingredients": [
      {
        "name": "Chicken breasts",
        "amountForFour": 4,
        "unit": "breasts",
        "note": "About 600g"
      },
      {
        "name": "Noodles",
        "amountForFour": 250,
        "unit": "g",
        "note": "E.g. egg noodles"
      },
      {
        "name": "Red pepper",
        "amountForFour": 1,
        "unit": "peppers"
      },
      {
        "name": "Carrots",
        "amountForFour": 2,
        "unit": "carrots"
      },
      {
        "name": "Spring onions",
        "amountForFour": 3,
        "unit": "spring onions"
      },
      {
        "name": "Peanut butter",
        "amountForFour": 3,
        "unit": "tbsp"
      },
      {
        "name": "Soy sauce",
        "amountForFour": 2,
        "unit": "tbsp"
      },
      {
        "name": "Lime",
        "amountForFour": 1,
        "unit": "limes"
      }
    ],
    "steps": [
      {
        "title": "Cook the noodles",
        "instruction": "Cook the noodles according to the packet instructions. Drain and set aside."
      },
      {
        "title": "Cook the chicken",
        "instruction": "Heat a little oil in a large pan and cook the chicken (cut into strips) for 5–6 minutes, until golden."
      },
      {
        "title": "Add the vegetables",
        "instruction": "Add the sliced pepper and julienned carrots. Cook for 3–4 minutes until slightly soft and the chicken is cooked through."
      },
      {
        "title": "Make the sauce",
        "instruction": "In a small bowl, mix the peanut butter, soy sauce and lime juice (add a splash of water if needed)."
      },
      {
        "title": "Combine and serve",
        "instruction": "Add the noodles and sauce to the pan. Toss everything together. Top with spring onions and serve immediately."
      }
    ],
    "tips": [
      "Use crunchy peanut butter for extra texture.",
      "Add chilli flakes or sriracha if you like it spicy.",
      "You can also use turkey instead of chicken."
    ]
  },
  "sweet-chilli-chicken-rice-bowls": {
    "id": "sweet-chilli-chicken-rice-bowls",
    "description": "Sweet chilli chicken, fluffy rice and crunchy fresh vegetables in a simple dinner bowl.",
    "ingredients": [
      {
        "name": "Chicken breast",
        "amountForFour": 600,
        "unit": "g"
      },
      {
        "name": "Microwave rice",
        "amountForFour": 250,
        "unit": "g"
      },
      {
        "name": "Red pepper",
        "amountForFour": 1,
        "unit": "peppers"
      },
      {
        "name": "Cucumber",
        "amountForFour": 1,
        "unit": "cucumbers"
      },
      {
        "name": "Carrots",
        "amountForFour": 2,
        "unit": "carrots"
      },
      {
        "name": "Sweet chilli sauce",
        "amountForFour": 4,
        "unit": "tbsp"
      },
      {
        "name": "Spring onions",
        "amountForFour": 2,
        "unit": "spring onions"
      },
      {
        "name": "Sesame seeds",
        "amountForFour": 1,
        "unit": "tbsp",
        "note": "Optional"
      }
    ],
    "steps": [
      {
        "title": "Cook the chicken",
        "instruction": "Slice the chicken and cook in a hot pan for 6–8 minutes until golden and cooked through."
      },
      {
        "title": "Prep the veg",
        "instruction": "Slice the pepper and cucumber, grate the carrots and chop the spring onions."
      },
      {
        "title": "Add the sauce",
        "instruction": "Stir the sweet chilli sauce through the chicken and cook for 1 minute."
      },
      {
        "title": "Heat the rice",
        "instruction": "Heat the microwave rice according to the packet."
      },
      {
        "title": "Build and serve",
        "instruction": "Divide the rice between bowls, add the chicken and veg, then top with spring onions and sesame seeds if using."
      }
    ],
    "tips": [
      "Use pre-cooked chicken to save even more time.",
      "Add avocado if you want extra creaminess.",
      "Swap chicken for tofu if you prefer."
    ]
  },
  "sausage-pesto-gnocchi": {
    "id": "sausage-pesto-gnocchi",
    "description": "Golden sausage and pan-fried gnocchi with pesto, juicy tomatoes, spinach and soft mozzarella.",
    "ingredients": [
      {
        "name": "Pork sausages",
        "amountForFour": 8,
        "unit": "sausages"
      },
      {
        "name": "Gnocchi",
        "amountForFour": 500,
        "unit": "g"
      },
      {
        "name": "Cherry tomatoes",
        "amountForFour": 250,
        "unit": "g"
      },
      {
        "name": "Spinach",
        "amountForFour": 2,
        "unit": "handfuls"
      },
      {
        "name": "Green pesto",
        "amountForFour": 4,
        "unit": "tbsp"
      },
      {
        "name": "Mozzarella",
        "amountForFour": 125,
        "unit": "g"
      },
      {
        "name": "Olive oil",
        "amountForFour": 1,
        "unit": "tbsp"
      },
      {
        "name": "Black pepper",
        "note": "To taste"
      }
    ],
    "steps": [
      {
        "title": "Cook the sausages",
        "instruction": "Slice the sausages and cook them in olive oil for 6–8 minutes until golden."
      },
      {
        "title": "Add the gnocchi",
        "instruction": "Stir the gnocchi into the pan and cook for 3–4 minutes until lightly golden."
      },
      {
        "title": "Add the tomatoes",
        "instruction": "Add the cherry tomatoes and cook for 2–3 minutes until they begin to soften and the sausages are cooked through."
      },
      {
        "title": "Stir in the pesto",
        "instruction": "Add the pesto and spinach. Stir until the spinach wilts."
      },
      {
        "title": "Finish and serve",
        "instruction": "Tear over the mozzarella, let it soften, then serve warm with black pepper."
      }
    ],
    "tips": [
      "Use chicken sausages if you prefer.",
      "Add peas or courgette for extra veg.",
      "A squeeze of lemon works well at the end."
    ]
  },
  "one-pan-mediterranean-chickpeas": {
    "id": "one-pan-mediterranean-chickpeas",
    "description": "A colourful one-pan dinner of tender chickpeas, tomatoes, spinach and crumbled feta.",
    "ingredients": [
      {
        "name": "Chickpeas",
        "amountForFour": 1,
        "unit": "tins",
        "note": "400g per tin"
      },
      {
        "name": "Cherry tomatoes",
        "amountForFour": 250,
        "unit": "g"
      },
      {
        "name": "Red onion",
        "amountForFour": 1,
        "unit": "onions"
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
        "name": "Feta",
        "amountForFour": 100,
        "unit": "g"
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
      }
    ],
    "steps": [
      {
        "title": "Sauté the onion",
        "instruction": "Heat the olive oil in a large pan and cook the chopped onion for 3–4 minutes. Add the garlic and cook for 1 minute."
      },
      {
        "title": "Add the tomatoes",
        "instruction": "Add the cherry tomatoes and cook for 5–6 minutes, stirring occasionally until they start to soften."
      },
      {
        "title": "Add the chickpeas",
        "instruction": "Add the chickpeas, oregano, a pinch of salt and pepper. Cook for 5 minutes, stirring gently."
      },
      {
        "title": "Add the spinach",
        "instruction": "Add the spinach and cook for 2–3 minutes until wilted."
      },
      {
        "title": "Finish and serve",
        "instruction": "Crumble over the feta and give everything a gentle stir. Serve warm."
      }
    ],
    "tips": [
      "Serve with rice, quinoa or crusty bread.",
      "Use kale instead of spinach if you prefer.",
      "Add a squeeze of lemon juice for extra freshness."
    ]
  },
  "thai-peanut-chicken-salad": {
    "id": "thai-peanut-chicken-salad",
    "description": "A crunchy, colourful chicken salad with creamy peanut-lime dressing and chopped peanuts.",
    "ingredients": [
      {
        "name": "Chicken breasts",
        "amountForFour": 4,
        "unit": "breasts",
        "note": "About 600g"
      },
      {
        "name": "Red cabbage",
        "amountForFour": 150,
        "unit": "g"
      },
      {
        "name": "Carrots",
        "amountForFour": 2,
        "unit": "carrots"
      },
      {
        "name": "Red pepper",
        "amountForFour": 1,
        "unit": "peppers"
      },
      {
        "name": "Cucumber",
        "amountForFour": 1,
        "unit": "cucumbers"
      },
      {
        "name": "Peanuts",
        "amountForFour": 50,
        "unit": "g",
        "note": "Chopped"
      },
      {
        "name": "Peanut butter",
        "amountForFour": 3,
        "unit": "tbsp"
      },
      {
        "name": "Soy sauce",
        "amountForFour": 2,
        "unit": "tbsp"
      },
      {
        "name": "Lime",
        "amountForFour": 1,
        "unit": "limes"
      }
    ],
    "steps": [
      {
        "title": "Prep the veg",
        "instruction": "Slice the cabbage, grate the carrots and slice the pepper and cucumber."
      },
      {
        "title": "Cook the chicken",
        "instruction": "Season the chicken with salt and pepper and fry in a pan for 6–8 minutes until cooked through. Slice into strips."
      },
      {
        "title": "Make the dressing",
        "instruction": "In a bowl, mix the peanut butter, soy sauce, lime juice and a little water until smooth."
      },
      {
        "title": "Combine",
        "instruction": "In a large bowl, toss the veg with the chicken and drizzle over the dressing."
      },
      {
        "title": "Finish and serve",
        "instruction": "Top with chopped peanuts and fresh coriander if using. Serve immediately or chilled."
      }
    ],
    "tips": [
      "Add chilli flakes for a spicy kick.",
      "Use crunchy peanut butter for extra texture.",
      "Keeps well in the fridge for lunch the next day."
    ]
  },
  "loaded-veggie-quesadillas": {
    "id": "loaded-veggie-quesadillas",
    "description": "Crisp golden tortillas packed with black beans, colourful peppers and melted cheddar.",
    "ingredients": [
      {
        "name": "Small tortillas",
        "amountForFour": 8,
        "unit": "tortillas",
        "note": "Corn or flour"
      },
      {
        "name": "Black beans",
        "amountForFour": 1,
        "unit": "tins",
        "note": "400g per tin"
      },
      {
        "name": "Red pepper",
        "amountForFour": 1,
        "unit": "peppers"
      },
      {
        "name": "Yellow pepper",
        "amountForFour": 1,
        "unit": "peppers"
      },
      {
        "name": "Red onion",
        "amountForFour": 1,
        "unit": "onions"
      },
      {
        "name": "Cheddar",
        "amountForFour": 150,
        "unit": "g",
        "note": "Grated"
      },
      {
        "name": "Fresh coriander",
        "note": "Optional"
      }
    ],
    "steps": [
      {
        "title": "Prep the veg",
        "instruction": "Slice the peppers and onion."
      },
      {
        "title": "Cook the veg",
        "instruction": "Heat a little oil in a pan and cook the peppers and onion for 5–6 minutes until softened."
      },
      {
        "title": "Combine",
        "instruction": "In a bowl, mix the beans, cooked veg and half of the cheese."
      },
      {
        "title": "Assemble",
        "instruction": "Add the filling to the tortillas, sprinkle with the remaining cheese and fold."
      },
      {
        "title": "Cook",
        "instruction": "Cook in a dry pan for 2–3 minutes on each side until golden and crispy. Slice and serve, with fresh coriander if using."
      }
    ],
    "tips": [
      "Serve with guacamole, sour cream or a simple tomato salad.",
      "Add sweetcorn or spinach if you have some.",
      "Use wholemeal tortillas for extra fibre."
    ]
  },
  "cheesy-leek-ham-potato-hash": {
    "id": "cheesy-leek-ham-potato-hash",
    "description": "Crispy golden potatoes with softened leeks, chopped ham and melted cheddar.",
    "ingredients": [
      {
        "name": "Baby potatoes",
        "amountForFour": 700,
        "unit": "g"
      },
      {
        "name": "Leeks",
        "amountForFour": 2,
        "unit": "leeks"
      },
      {
        "name": "Cooked ham",
        "amountForFour": 200,
        "unit": "g"
      },
      {
        "name": "Cheddar",
        "amountForFour": 150,
        "unit": "g",
        "note": "Grated"
      },
      {
        "name": "Garlic",
        "amountForFour": 2,
        "unit": "cloves"
      },
      {
        "name": "Olive oil",
        "amountForFour": 2,
        "unit": "tbsp"
      },
      {
        "name": "Spring onions",
        "amountForFour": 2,
        "unit": "spring onions",
        "note": "Optional"
      },
      {
        "name": "Salt & pepper",
        "note": "To taste"
      }
    ],
    "steps": [
      {
        "title": "Cook the potatoes",
        "instruction": "Halve the potatoes and boil for 10 minutes until just tender. Drain well."
      },
      {
        "title": "Soften the leeks",
        "instruction": "Slice the leeks. Heat half the olive oil in a large frying pan, add the leeks and garlic, and cook for 4–5 minutes until soft."
      },
      {
        "title": "Crisp the potatoes",
        "instruction": "Add the remaining oil and the potatoes to the pan. Cook for 5–6 minutes, turning occasionally, until golden."
      },
      {
        "title": "Add the ham and cheese",
        "instruction": "Stir in the chopped ham, season with salt and pepper, then sprinkle over the cheddar. Cover for 1–2 minutes until melted."
      },
      {
        "title": "Finish and serve",
        "instruction": "Top with sliced spring onions if using, and serve straight away."
      }
    ],
    "tips": [
      "Great for using up leftover cooked potatoes or ham.",
      "Swap cheddar for mozzarella or gruyère if you prefer.",
      "Add peas or spinach for extra veg."
    ]
  },
  "beef-mushroom-stroganoff": {
    "id": "beef-mushroom-stroganoff",
    "description": "Tender beef and mushrooms in a creamy paprika sauce, served over fluffy rice.",
    "ingredients": [
      {
        "name": "Beef strips",
        "amountForFour": 400,
        "unit": "g"
      },
      {
        "name": "Mushrooms",
        "amountForFour": 250,
        "unit": "g"
      },
      {
        "name": "Onion",
        "amountForFour": 1,
        "unit": "onions"
      },
      {
        "name": "Garlic",
        "amountForFour": 2,
        "unit": "cloves"
      },
      {
        "name": "Paprika",
        "amountForFour": 1,
        "unit": "tbsp"
      },
      {
        "name": "Beef stock",
        "amountForFour": 200,
        "unit": "ml"
      },
      {
        "name": "Crème fraîche",
        "amountForFour": 3,
        "unit": "tbsp"
      },
      {
        "name": "Rice",
        "amountForFour": 250,
        "unit": "g"
      }
    ],
    "steps": [
      {
        "title": "Cook the rice",
        "instruction": "Cook the rice according to the packet instructions. Drain if needed and keep warm."
      },
      {
        "title": "Brown the beef",
        "instruction": "Heat a little oil in a large pan and cook the beef strips for 2–3 minutes until browned. Remove and set aside."
      },
      {
        "title": "Cook the veg",
        "instruction": "In the same pan, cook the sliced onion and mushrooms for 5 minutes. Add the garlic and paprika for the last minute."
      },
      {
        "title": "Make the sauce",
        "instruction": "Pour in the beef stock and stir in the crème fraîche. Return the beef to the pan and simmer for 2–3 minutes."
      },
      {
        "title": "Serve",
        "instruction": "Spoon the stroganoff over the rice and serve straight away."
      }
    ],
    "tips": [
      "Use sirloin or rump strips for the best texture.",
      "Add a small spoon of mustard if you have some.",
      "Great served with rice, mash or noodles."
    ]
  },
  "halloumi-sweet-chilli-wraps": {
    "id": "halloumi-sweet-chilli-wraps",
    "description": "Golden halloumi, crisp vegetables and sweet chilli sauce wrapped in soft tortillas.",
    "ingredients": [
      {
        "name": "Halloumi",
        "amountForFour": 225,
        "unit": "g"
      },
      {
        "name": "Small wraps",
        "amountForFour": 8,
        "unit": "wraps"
      },
      {
        "name": "Red pepper",
        "amountForFour": 1,
        "unit": "peppers"
      },
      {
        "name": "Cucumber",
        "amountForFour": 1,
        "unit": "cucumbers"
      },
      {
        "name": "Carrots",
        "amountForFour": 2,
        "unit": "carrots"
      },
      {
        "name": "Spinach",
        "amountForFour": 2,
        "unit": "handfuls"
      },
      {
        "name": "Sweet chilli sauce",
        "amountForFour": 4,
        "unit": "tbsp"
      },
      {
        "name": "Lime",
        "amountForFour": 1,
        "unit": "limes"
      }
    ],
    "steps": [
      {
        "title": "Prep the veg",
        "instruction": "Slice the pepper and cucumber, grate the carrots and cut the lime into wedges."
      },
      {
        "title": "Cook the halloumi",
        "instruction": "Slice the halloumi and fry in a dry pan for 2–3 minutes per side until golden."
      },
      {
        "title": "Warm the wraps",
        "instruction": "Warm the wraps in a pan or microwave for a few seconds."
      },
      {
        "title": "Fill the wraps",
        "instruction": "Add spinach, cucumber, carrot, pepper and halloumi to each wrap, then drizzle with sweet chilli sauce."
      },
      {
        "title": "Wrap and serve",
        "instruction": "Squeeze over a little lime, fold the wraps and serve straight away."
      }
    ],
    "tips": [
      "Add avocado if you want extra creaminess.",
      "Use lettuce instead of spinach if preferred.",
      "Great for a quick lunch or light dinner."
    ]
  },
  "crispy-cod-pea-potato-smash": {
    "id": "crispy-cod-pea-potato-smash",
    "description": "Crisp, golden cod on a rustic smash of baby potatoes, peas and leeks, finished with lemon.",
    "ingredients": [
      {
        "name": "Cod fillets",
        "amountForFour": 4,
        "unit": "fillets",
        "note": "About 600g"
      },
      {
        "name": "Baby potatoes",
        "amountForFour": 700,
        "unit": "g"
      },
      {
        "name": "Frozen peas",
        "amountForFour": 200,
        "unit": "g"
      },
      {
        "name": "Leek",
        "amountForFour": 1,
        "unit": "leeks"
      },
      {
        "name": "Garlic",
        "amountForFour": 2,
        "unit": "cloves"
      },
      {
        "name": "Breadcrumbs",
        "amountForFour": 50,
        "unit": "g"
      },
      {
        "name": "Cheddar",
        "amountForFour": 50,
        "unit": "g",
        "note": "Grated"
      },
      {
        "name": "Fresh parsley",
        "note": "Optional"
      },
      {
        "name": "Lemon",
        "amountForFour": 1,
        "unit": "lemons"
      }
    ],
    "steps": [
      {
        "title": "Cook the potatoes",
        "instruction": "Place the potatoes in a pan of salted water and boil for 15–18 minutes until tender. Drain and set aside."
      },
      {
        "title": "Cook the cod",
        "instruction": "Mix the breadcrumbs with half the cheese. Season the cod, then press into the crumb mixture. Heat a little oil in a large pan and cook the cod for 3–4 minutes each side until golden and cooked through."
      },
      {
        "title": "Cook the leek",
        "instruction": "In the same pan, add a little more oil and cook the sliced leek and minced garlic for 3–4 minutes until soft."
      },
      {
        "title": "Make the smash",
        "instruction": "Add the peas to the leek and cook for 2 minutes. Add the drained potatoes and mash roughly. Stir in the remaining cheese, a squeeze of lemon juice, and season with salt and pepper."
      },
      {
        "title": "Serve",
        "instruction": "Spoon the pea and potato smash onto plates, top with the crispy cod and finish with fresh parsley if using and a little extra lemon juice."
      }
    ],
    "tips": [
      "Use smoked haddock instead of cod for a richer flavour.",
      "Add a handful of spinach with the peas for extra greens.",
      "You can use panko breadcrumbs for extra crunch."
    ]
  },
  "lemon-chicken-pea-risotto": {
    "id": "lemon-chicken-pea-risotto",
    "description": "Creamy risotto with tender chicken, bright green peas, lemon and parmesan.",
    "ingredients": [
      {
        "name": "Chicken breasts",
        "amountForFour": 2,
        "unit": "breasts",
        "note": "About 300g"
      },
      {
        "name": "Risotto rice",
        "amountForFour": 300,
        "unit": "g",
        "note": "E.g. arborio"
      },
      {
        "name": "Onion",
        "amountForFour": 1,
        "unit": "onions"
      },
      {
        "name": "Garlic",
        "amountForFour": 2,
        "unit": "cloves"
      },
      {
        "name": "Chicken stock",
        "amountForFour": 1000,
        "unit": "ml",
        "note": "Hot"
      },
      {
        "name": "Frozen peas",
        "amountForFour": 150,
        "unit": "g"
      },
      {
        "name": "Lemon",
        "amountForFour": 1,
        "unit": "lemons",
        "note": "Zest and juice"
      },
      {
        "name": "Parmesan",
        "amountForFour": 50,
        "unit": "g",
        "note": "Grated"
      },
      {
        "name": "Fresh parsley",
        "note": "Optional"
      }
    ],
    "steps": [
      {
        "title": "Cook the chicken",
        "instruction": "Cut the chicken into bite-sized pieces. Season with salt and pepper. Heat a little oil in a large pan and cook the chicken for 5–6 minutes until golden and cooked through. Remove and set aside."
      },
      {
        "title": "Sauté the onion and rice",
        "instruction": "In the same pan, add a little more oil and cook the chopped onion for 3–4 minutes until soft. Add the garlic and rice and cook for 1 minute, stirring constantly."
      },
      {
        "title": "Add the stock",
        "instruction": "Gradually add the hot chicken stock, one ladle at a time, stirring frequently and allowing the liquid to be absorbed before adding more. Continue for 15–18 minutes until the rice is creamy and tender."
      },
      {
        "title": "Add the chicken and peas",
        "instruction": "Stir the cooked chicken and peas into the risotto and cook for 2–3 minutes until heated through."
      },
      {
        "title": "Finish and serve",
        "instruction": "Stir in the lemon zest and juice and most of the parmesan. Season to taste and top with extra parmesan and fresh parsley if using. Serve immediately."
      }
    ],
    "tips": [
      "You can use leftover cooked chicken to save time.",
      "Add a handful of spinach at the end if you like.",
      "Use hot stock and add it gradually for the creamiest risotto."
    ]
  },
  "tuna-sweetcorn-pasta-bake": {
    "id": "tuna-sweetcorn-pasta-bake",
    "description": "A cosy pasta bake with tuna, sweetcorn, creamy tomato sauce and golden melted cheddar.",
    "ingredients": [
      {
        "name": "Pasta",
        "amountForFour": 300,
        "unit": "g"
      },
      {
        "name": "Tuna",
        "amountForFour": 2,
        "unit": "tins"
      },
      {
        "name": "Sweetcorn",
        "amountForFour": 1,
        "unit": "tins"
      },
      {
        "name": "Tomato pasta sauce",
        "amountForFour": 500,
        "unit": "g"
      },
      {
        "name": "Cheddar",
        "amountForFour": 150,
        "unit": "g",
        "note": "Grated"
      },
      {
        "name": "Crème fraîche",
        "amountForFour": 2,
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
        "instruction": "Cook the pasta in salted water until just done, then drain."
      },
      {
        "title": "Make the sauce",
        "instruction": "Mix the pasta sauce, crème fraîche, tuna and sweetcorn in a large bowl."
      },
      {
        "title": "Combine",
        "instruction": "Stir in the cooked pasta and season with salt and pepper."
      },
      {
        "title": "Add the cheese",
        "instruction": "Spoon into a baking dish and scatter the cheddar on top."
      },
      {
        "title": "Bake and serve",
        "instruction": "Bake for 15 minutes at 200°C until hot and golden."
      }
    ],
    "tips": [
      "Use leftover cooked pasta to save even more time.",
      "Add frozen peas for extra veg.",
      "Swap cheddar for mozzarella if you prefer."
    ]
  },
  "quick-cottage-pie-skillet": {
    "id": "quick-cottage-pie-skillet",
    "description": "A comforting skillet cottage pie with savoury beef and vegetables under a golden mashed potato topping.",
    "ingredients": [
      {
        "name": "Beef mince",
        "amountForFour": 500,
        "unit": "g",
        "note": "5% fat"
      },
      {
        "name": "Potatoes",
        "amountForFour": 800,
        "unit": "g"
      },
      {
        "name": "Carrots",
        "amountForFour": 2,
        "unit": "carrots"
      },
      {
        "name": "Onion",
        "amountForFour": 1,
        "unit": "onions"
      },
      {
        "name": "Garlic",
        "amountForFour": 2,
        "unit": "cloves"
      },
      {
        "name": "Frozen peas",
        "amountForFour": 150,
        "unit": "g"
      },
      {
        "name": "Tomato purée",
        "amountForFour": 2,
        "unit": "tbsp"
      },
      {
        "name": "Beef stock",
        "amountForFour": 400,
        "unit": "ml",
        "note": "Hot"
      },
      {
        "name": "Cheddar",
        "amountForFour": 50,
        "unit": "g",
        "note": "Grated, optional"
      }
    ],
    "steps": [
      {
        "title": "Cook the beef",
        "instruction": "Heat a little oil in a large pan over medium heat. Add the beef mince and cook until browned. Add the chopped onion and carrot and cook for 4–5 minutes until soft. Stir in the minced garlic and cook for 1 minute."
      },
      {
        "title": "Add flavour",
        "instruction": "Stir in the tomato purée and cook for 1–2 minutes. Pour in the hot beef stock, season with salt and pepper and let it simmer for 10 minutes until slightly thickened."
      },
      {
        "title": "Add the peas",
        "instruction": "Stir in the frozen peas and cook for a further 2–3 minutes. Taste and adjust the seasoning. Keep on a low heat while you make the mash."
      },
      {
        "title": "Make the mash",
        "instruction": "Meanwhile, peel and boil the potatoes in salted water for 15–18 minutes until tender. Drain and mash with a little salt, pepper and a splash of milk or butter (optional) until creamy."
      },
      {
        "title": "Top and serve",
        "instruction": "Spoon the mashed potato over the beef mixture in the skillet. Sprinkle with grated cheese if using and cook on a low heat for 2–3 minutes until melted, or place under a grill for a golden top. Finish with fresh parsley if you have it and serve."
      }
    ],
    "tips": [
      "Use lean beef mince (5% fat) for a lighter option.",
      "Add a dash of Worcestershire sauce for extra depth of flavour.",
      "You can swap beef for turkey mince or lentils for a vegetarian version."
    ]
  }
};

export function getRecipeDetails(id: string): RecipeDetails | undefined {
  return recipeDetails[id];
}

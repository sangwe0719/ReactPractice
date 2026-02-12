import React from "react";
import RecipeCard from "./RecipeCard";

function Recipes() {
  const recipes = [
    {
      title: "Chicken Noodle Soup",
      ingredients: [
        "2 tbsp extra-virgin olive oil",
        "1 yellow onion",
        "2 carrots",
        "2 stalks celery",
        "8 cups chicken broth",
        "Egg noodles",
        "Cooked chicken"
      ],
      description:
        "Chop and sauté vegetables. Add broth and noodles. Add chicken and simmer."
    },
    {
      title: "Curried Egg Salad",
      ingredients: [
        "12 hard boiled eggs",
        "½ cup mayonnaise",
        "½ cup whole grain mustard",
        "1 tbsp curry powder",
        "1 tsp garlic powder",
        "¼ cup chopped onion"
      ],
      description:
        "Chop eggs and mix with ingredients. Chill at least 30 minutes."
    },
    {
      title: "Oat Clusters",
      ingredients: [
        "1 cup rolled oats",
        "2 tbsp peanut butter",
        "¼ cup walnuts",
        "¼ cup dried cranberries",
        "1 banana"
      ],
      description:
        "Mix ingredients, shape clusters, and bake until golden."
    }
  ];

  return (
    <div className="recipes-container">
      <h2 className="recipes-title">Case: Recipes</h2>

      <div className="recipes-grid">
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} {...recipe} />
        ))}
      </div>
    </div>
  );
}

export default Recipes;

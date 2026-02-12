import React from "react";

function RecipeCard({ title, ingredients, description }) {
  return (
    <div className="recipe-card">
      <h3>{title}</h3>
      <ul>
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <p className="recipe-desc">{description}</p>
    </div>
  );
}

export default RecipeCard;
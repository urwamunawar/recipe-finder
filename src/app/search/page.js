"use client";
import Style from "./page.module.css";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function searchrecipes() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("recipes")) || [];
    setRecipes(saved);
  }, []);

  const handleSearch = async (e) => {
  e.preventDefault();


  const localResult = recipes.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  let combinedResults = [...localResult];

  try {

    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );
    const data = await res.json();

    if (data.meals) {
      const apiResult = data.meals.map((meal) => {
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
          const ing = meal[`strIngredient${i}`];
          if (ing) ingredients.push(ing);
        }

        return {
          title: meal.strMeal,
          desc: meal.strInstructions,
          ingredients,
          owner: "API Recipe",
        };
      });
      combinedResults = [...localResult, ...apiResult];
    }
  } catch (error) {
    console.error("API error:", error);
  }

  setFiltered(combinedResults);
};


  return (
    <div className="container">
      <h1>🔍 Search Recipe</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter recipe name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className={Style.recipelist}>
        {filtered.length > 0 ? (
          filtered.map((r, i) => (
            <div key={i} className={Style.recipecard}>
              <h2>{r.title}</h2>
              <p>{r.desc}</p>
              <ul>
                {r.ingredients.map((ing, j) => (
                  <li key={j}>{ing}</li>
                ))}
              </ul>
              <p>Recipe by: {r.owner}</p>
            </div>
          ))
        ) : (
          <p>No recipe found!</p>
        )}
      </div>

      <Link href="/">Go to home</Link>
    </div>
  );
}

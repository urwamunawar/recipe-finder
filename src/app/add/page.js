"use client";
import Link from "next/link";
import { useState } from "react";
import PrivateRoute from "../PrivateRoute.js/page";

export default function AddRecipe() {
  const [ingredients, setIngredients] = useState([""]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();
    const owner = localStorage.getItem("username") || "Unknown User";
    if (!title || !desc) return alert("Please fill all fields!");

    const newRecipe = { title, desc, ingredients, owner };
    const oldRecipes = JSON.parse(localStorage.getItem("recipes")) || [];
    localStorage.setItem("recipes", JSON.stringify([...oldRecipes, newRecipe]));

    setTitle("");
    setDesc("");
    setIngredients([""]);
    alert("Recipe Added!");
  };


  const handleIngredientChange = (value, index) => {
    const updatedIngredients = [...ingredients];
    updatedIngredients[index] = value;
    setIngredients(updatedIngredients);
  };

  const addIngredientField = () => {
    setIngredients([...ingredients, ""]);
  };

  return (
    <PrivateRoute>
    <div className="container">
      <h1>➕ Add Recipe</h1>

      <form onSubmit={handleSubmit} >
        <input
          type="text"
          placeholder="Recipe Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Recipe Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <h3>Ingredients</h3>
        {ingredients.map((ing, i) => (
          <input
            key={i}
            type="text"
            placeholder="Ingredient Name , Quantity, Unit"
            value={ing}

            onChange={(e) => handleIngredientChange(e.target.value, i)}
          />
        ))}
        <button type="button" onClick={addIngredientField}>
          ➕ Add Ingredient
        </button>

        <button type="submit">Add Recipe</button>
      </form>

      <Link href="/">Go to home</Link>
    </div>
    </PrivateRoute>
  );
}

"use client";
import Style from "./page.module.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import PrivateRoute from "../PrivateRoute.js/page";

export default function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("username") || "Unknown User";
    setUsername(user);

    const saved = JSON.parse(localStorage.getItem("recipes")) || [];
    const mySaved = saved.filter((r) => r.owner === user);
    setRecipes(mySaved);
  }, []);

  const Delete = (index) => {
    
    const update = recipes.filter((e,i)=>i !== index)
    setRecipes(update);
  }

  return (
    <PrivateRoute>
    <div className="container">
      <h1>Your Recipe</h1>

      <div className={Style.recipelist}>
            {recipes.length > 0 ? (
            recipes.map((r, i) => (
                <div key={i} className={Style.recipecard}>
                <h2>{r.title}</h2>
                <p>{r.desc}</p>
                <ul>
                    {r.ingredients.map((ing, j) => (
                    <li key={j}>{ing}</li>
                    ))}
                </ul>
                <p>Recipe by: {r.owner}</p>
                <button onClick={()=> Delete(i)}>Delete Recipe</button>
                </div>
            ))
            ) : (
            <p>You haven't added any recipes yet!</p>
            )
            
            }
      </div>

      <Link href="/">Go to home</Link>
    </div>
    </PrivateRoute>
  );
}

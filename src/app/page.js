"use client"; // client component banana zaroori hai
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "./globals.css";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [owner ,setowner] = useState("unknown your")
  const router = useRouter();


  useEffect(() => {
    const status = localStorage.getItem("isLoggedIn");
    const user = localStorage.getItem("username");
    if (status === "true") {
      setIsLoggedIn(true);
      setowner(user);
    }
  }, []);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("recipes")) || [];
    setRecipes(saved);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    setIsLoggedIn(false);
    setowner("Unknown User");
  };



  return (
    <div className="container">
      <h1>🍴 Welcome to Recipe Finder</h1>

      <button onClick={() => router.push("/search")}>Search Recipe</button>

      {isLoggedIn ? (
        <>
          <button onClick={ () => router.push("/myRecipes")}>Your Recipes</button>
          <button onClick={() => router.push("/add")}>Add Recipe</button>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
        <button onClick={() => router.push("/login")}>Login</button>
        <button onClick={() => router.push("/signin")}>signin</button>
        </>
      )}
    </div>
  );
}

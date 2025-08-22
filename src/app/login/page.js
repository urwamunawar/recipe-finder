"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const Router = useRouter();

  const handlesubmit = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user")) || [];

    const validuser = user.find(
      (user) => user.username === username && user.password === password
    );

    if (validuser) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      Router.push("/");
    } else {
      alert("email password incorrect");
    }
  };
  return (
    <div className="container">
      <h1>LOGIN</h1>
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => {
            setusername(e.target.value);
          }}
        />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => {
            setpassword(e.target.value);
          }}
        />
        <button type="submit">Login</button>
      </form>
      <Link href="/">Go to home</Link>
    </div>
  );
}

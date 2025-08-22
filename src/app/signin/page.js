"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";


export default function Signin() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [confirmpassword, setconfirmpassword] = useState("");
  const Router = useRouter();
  const handlesubmit = (e) => {
    e.preventDefault();
    if(password !== confirmpassword){
        alert("password not match");
        return;
    }

    const user = JSON.parse(localStorage.getItem("user")) || [];
    const userexist = user.find((user)=> user.username === username)
    if(userexist){
        alert("already exist username");
        return;
    }

    user.push({username,password});
    localStorage.setItem("user",JSON.stringify(user));
    alert("your account has created!");
    Router.push("/login");

  };

  return (
    <div className="container">
        <h1>Signin</h1>
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setusername(e.target.value)}
        />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmpassword}
          onChange={(e) => setconfirmpassword(e.target.value)}
        />
        <button type="submit">submit</button>
      </form>
      <Link href="/">Go to home</Link>
    </div>
  );
}

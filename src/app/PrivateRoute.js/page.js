"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PrivateRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const status = localStorage.getItem("isLoggedIn");
    if (status === "true") {
      setIsLoggedIn(true);
    } else {
      router.push("/login"); // agar login na ho to login page par bhej do
    }
    setLoading(false);
  }, [router]);

//   if (loading) return <p>Loading...</p>;

  return isLoggedIn ? children : null;
}

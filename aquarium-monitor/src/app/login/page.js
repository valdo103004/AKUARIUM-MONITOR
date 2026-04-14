"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (user === "admin" && pass === "123") {
      router.push("/dashboard");
    } else {
      alert("Login gagal");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-blue-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-80">
        <h1 className="text-2xl font-bold mb-4 text-center">Login Akuarium</h1>

        <input
          type="text"
          placeholder="Username"
          className="border w-full p-2 mb-3"
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full p-2 mb-3"
          onChange={(e) => setPass(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full p-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}
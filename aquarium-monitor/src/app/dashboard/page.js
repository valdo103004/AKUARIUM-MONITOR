"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [ph, setPh] = useState(7.2);
  const [temp, setTemp] = useState(28);

  useEffect(() => {
    const interval = setInterval(() => {
      setPh((Math.random() * 3 + 5).toFixed(1));
      setTemp((Math.random() * 10 + 24).toFixed(1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const checkPH = () => {
    if (ph < 6.5) return "pH rendah - Naikkan pH";
    if (ph > 8) return "pH tinggi - Turunkan pH";
    return "pH Normal";
  };

  const checkTemp = () => {
    if (temp < 26) return "Suhu dingin - Naikkan suhu";
    if (temp > 30) return "Suhu panas - Turunkan suhu";
    return "Suhu Normal";
  };

  return (
    <div className="p-10 bg-sky-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Dashboard Akuarium</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">pH Air</h2>
          <p className="text-4xl mt-3">{ph}</p>
          <p className="mt-2 text-blue-500">{checkPH()}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">Suhu Air</h2>
          <p className="text-4xl mt-3">{temp}°C</p>
          <p className="mt-2 text-red-500">{checkTemp()}</p>
        </div>
      </div>
    </div>
  );
}
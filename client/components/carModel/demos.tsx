"use client";

import { useEffect, useState } from "react";

// ==================== DEMO 1 – ENGINE RPM ====================
export function EngineRevDemo({ isActive }: { isActive: boolean }) {
  const [rpm, setRpm] = useState(800);

  useEffect(() => {
    if (!isActive) return;
    let rev = 800;

    const interval = setInterval(() => {
      rev = rev >= 8500 ? 800 : rev + 300;
      setRpm(rev);
    }, 120);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="bg-slate-50 p-4 rounded-lg h-32 flex flex-col justify-center items-center">
      <p className="text-xs text-slate-500 mb-1">Engine RPM</p>
      <div className="text-2xl font-bold text-red-600">{rpm.toLocaleString()} rpm</div>

      <div className="w-full h-2 bg-slate-200 rounded mt-2">
        <div
          className="h-2 bg-red-500 rounded transition-all duration-200"
          style={{ width: `${(rpm / 9000) * 100}%` }}
        />
      </div>
    </div>
  );
}

// ==================== DEMO 2 – SPEED ====================
export function SpeedDemo({ isActive }: { isActive: boolean }) {
  const [speed, setSpeed] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    let s = 0;

    const interval = setInterval(() => {
      s = s >= 330 ? 0 : s + 15;
      setSpeed(s);
    }, 100);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="bg-slate-50 p-4 rounded-lg h-32 flex flex-col justify-center items-center">
      <p className="text-xs text-slate-500 mb-1">Top Speed</p>
      <div className="text-3xl font-bold text-blue-600">{speed} km/h</div>
    </div>
  );
}

// ==================== DEMO 3 – LED LIGHT ====================
export function LedLightDemo({ isActive }: { isActive: boolean }) {
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => setGlow((g) => !g), 500);
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="bg-slate-50 p-4 rounded-lg h-32 flex items-center justify-center">
      <div
        className={`w-20 h-8 rounded-xl transition-all duration-300 ${
          glow ? "bg-yellow-300 shadow-yellow-300 shadow-lg" : "bg-yellow-100"
        }`}
      ></div>
    </div>
  );
}

// ==================== DEMO 4 – SLIDE NAME ====================
export function CarSlideDemo({ isActive }: { isActive: boolean }) {
  const cars = ["Huracán", "Urus", "Aventador", "Veneno"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % cars.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="bg-slate-50 p-4 rounded-lg h-32 flex items-center justify-center">
      <div className="text-xl font-bold text-slate-700 transition-all duration-500">
        {cars[index]}
      </div>
    </div>
  );
}

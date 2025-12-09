"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import Mclaren3D from "../3D car/mclaren";
import Lambo3D from "../3D car/Lambo3D";
import Ferari3D from "../3D car/ferari";
import Poscher3D from "../3D car/poscher";
import Bugatti3D from "../3D car/bugatti";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cars = [
  { name: "McLaren", component: <Mclaren3D /> },
  { name: "Lamborghini", component: <Lambo3D /> },
  { name: "Ferrari", component: <Ferari3D /> },
  { name: "Porsche", component: <Poscher3D /> },
  { name: "Bugatti", component: <Bugatti3D /> },
];

export default function Car3DHorizontalSlider() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const next = () => setIndex((i) => (i + 1) % cars.length);
  const prev = () => setIndex((i) => (i - 1 + cars.length) % cars.length);

  return (
    <div className="relative w-full overflow-hidden py-10">
      {/* SLIDE LIST */}
      <motion.div
        ref={containerRef}
        className="flex transition-transform duration-700"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {cars.map((car, i) => (
          <div key={i} className="w-full flex-shrink-0">
            <div className="text-center text-2xl font-bold mb-4">{car.name}</div>
            {car.component}
          </div>
        ))}
      </motion.div>

      {/* Navigation Buttons */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/60 backdrop-blur-md p-3 rounded-full shadow hover:bg-white"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/60 backdrop-blur-md p-3 rounded-full shadow hover:bg-white"
      >
        <ChevronRight />
      </button>

      {/* Dots */}
      <div className="flex justify-center mt-6 gap-2">
        {cars.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              i === index ? "bg-black" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

"use client";

import { useRef, useState, useEffect } from "react";
import Car3DHorizontalSlider from "@/components/carModel/Car3DSlider";
import { EngineRevDemo, SpeedDemo, LedLightDemo, CarSlideDemo } from "./demos";

const carFeatures = [
  {
    description: "Động cơ V10 mạnh mẽ, tăng tốc 0-100km/h chỉ trong 2.9s.",
    demo: EngineRevDemo,
    size: "large",
  },
  {
    description: "Siêu SUV mạnh nhất thế giới – tốc độ & tiện nghi.",
    demo: SpeedDemo,
    size: "medium",
  },
  {
    description: "Thiết kế iconic với hệ thống đèn LED đặc trưng.",
    demo: LedLightDemo,
    size: "medium",
  },
];


export function CarModel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeDemo, setActiveDemo] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="relative z-10">
      <div className="bg-white rounded-t-[3rem] pt-16 pb-20 px-4">
        <div className="max-w-7xl mx-auto">

          {/* TITLE */}
          <div className="text-center mb-16 transition-all duration-700">
            <h2 className="text-4xl font-bold text-slate-900">
              Bộ Sưu Tập{" "}
              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                Siêu Xe 3D
              </span>
            </h2>
            <p className="text-slate-600 mt-4">
              Hiệu ứng mô phỏng trực quan – khởi động động cơ, tăng tốc, đèn LED và chuyển đổi model.
            </p>
          </div>

          {/* SLIDER 3D */}
          <Car3DHorizontalSlider />

          {/* FEATURES */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
            {carFeatures.map(
              (
                car: { description: string; demo: any; size: string },
                index: number
              ) => (
                <div
                  key={index}
                  className={`group transition-all duration-700 ${
                    car.size === "large" ? "md:col-span-2" : ""
                  }`}
                  onMouseEnter={() => setActiveDemo(index)}
                  onMouseLeave={() => setActiveDemo(null)}
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200">

                    <div className="mb-6">
                      <car.demo
                        isActive={activeDemo === index || isVisible}
                      />
                    </div>

                    <p className="text-slate-600 text-sm">{car.description}</p>
                  </div>
                </div>
              )
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

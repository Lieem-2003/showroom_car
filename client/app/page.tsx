"use client";

import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { HeroSection } from "@/components/hero-section"
import { ProblemSolutionSection } from "@/components/problem-solution-section"
import Aurora from "@/components/Aurora"
import { CarModel } from "@/components/carModel/CarModel"
import { AITeamSection } from "@/components/ai-team-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import dynamic from "next/dynamic"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

// ❌ KHÔNG được import trực tiếp ROI calculator
// import { ROICalculatorSection } from "@/components/roi-calculator-section"

// ✅ Import DYNAMIC – TẮT SSR
const ROICalculatorSection = dynamic(
  () => import("@/components/roi-calculator-section").then(m => m.ROICalculatorSection),
  { ssr: false }
)

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <main className="min-h-screen relative overflow-hidden">
        <div className="fixed inset-0 w-full h-full">
          <Aurora colorStops={["#475569", "#64748b", "#475569"]} amplitude={1.2} blend={0.6} speed={0.8} />
        </div>

        <div className="relative z-10">
          <GlassmorphismNav />
          <HeroSection />
          <ProblemSolutionSection />
          <CarModel />
          <AITeamSection />
          <TestimonialsSection />

          {/* ROI Calculator chạy hoàn toàn phía client */}
          <ROICalculatorSection />

          <CTASection />
          <Footer />
        </div>
      </main>
    </div>
  )
}

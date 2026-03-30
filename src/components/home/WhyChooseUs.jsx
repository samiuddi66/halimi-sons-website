import React from "react";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const REASONS = [
  "PEC registered C4/E category contractor",
  "Engineer-owned and operated company",
  "Serving government and private sectors",
  "Experienced team with skilled workforce",
  "Modern machinery and equipment fleet",
  "Never blacklisted by any organization",
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 bg-white border-t-2 border-gray-100">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left - Geometric visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto relative">
              <div className="absolute inset-8 bg-[#0a1628]" />
              <div className="absolute top-0 left-0 w-3/4 h-3/4 border-2 border-[#c8963e]" />
              <div className="absolute bottom-0 right-0 w-3/4 h-3/4 bg-[#c8963e]/10" />
              <div className="absolute inset-16 flex flex-col items-center justify-center text-center z-10">
                <span className="text-7xl font-bold text-[#c8963e]">2018</span>
                <span className="text-white text-lg tracking-wider mt-2">ESTABLISHED</span>
                <span className="text-white text-2xl font-bold tracking-wider">PEC LICENSED</span>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-0.5 bg-[#c8963e]" />
              <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Why Halimi & Sons</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a1628] mb-8 tracking-tight">
              Engineer-Owned,<br />Quality-Driven
            </h2>
            <p className="text-[#6b7b8d] leading-relaxed mb-8">
              Halimi & Sons Construction Company is registered with Pakistan Engineering Council (PEC) under 
              category C4/E. Our mission is to deliver best quality services in the field of construction 
              across Khyber Pakhtunkhwa and beyond.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REASONS.map((reason, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#c8963e] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#0a1628] font-medium">{reason}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
import React from "react";
import { motion } from "framer-motion";
import { Target, Award, Users, Shield } from "lucide-react";

export default function About() {
  return (
    <div>
      {/* Header */}
      <section className="blueprint-bg py-32 relative overflow-hidden border-b-2 border-[#c8963e]/30">
        <div className="absolute top-0 left-1/2 w-96 h-96 border border-[#c8963e]/10 rounded-full -translate-x-1/2 -translate-y-48" />
        <div className="max-w-7xl mx-auto px-8 relative">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-0.5 bg-[#c8963e]" />
            <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Our Story</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight">About Us</h1>
          <p className="text-white/50 text-lg mt-4 max-w-xl">
            Engineer-owned company registered with Pakistan Engineering Council, dedicated to quality construction.
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600"
                  alt="Construction site"
                  className="relative z-10 w-full max-w-md"
                />
                <div className="absolute -bottom-4 -right-4 w-full max-w-md h-full bg-[#c8963e]/10 -z-0" />
                <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#c8963e] -z-0" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-[#c8963e]" />
                <span className="text-[#c8963e] text-xs font-semibold tracking-[0.3em] uppercase">Who We Are</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-6">
                Engineer-Owned<br />Construction Company
              </h2>
              <p className="text-[#6b7b8d] leading-relaxed mb-4">
                The M/S Halimi & Sons Construction Company is an engineer-owned company registered with 
                Pakistan Engineering Council (PEC) under the category of "C4/E". The company was established 
                in 2018.
              </p>
              <p className="text-[#6b7b8d] leading-relaxed mb-8">
                Our main aim is to give our best quality and unique services to our country, especially to 
                Khyber Pakhtunkhwa (KP) and fellow citizens in the field of construction.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-[#c8963e] shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-[#0a1628]">Mission</p>
                    <p className="text-sm text-[#6b7b8d]">Build infrastructures that help people build lasting memories and legacies</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-[#c8963e] shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-[#0a1628]">Registration</p>
                    <p className="text-sm text-[#6b7b8d]">PEC License C4/E Category, NTN & KPRA Registered</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Capabilities */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center gap-3 justify-center mb-4">
              <div className="w-8 h-0.5 bg-[#c8963e]" />
              <span className="text-[#c8963e] text-xs font-semibold tracking-[0.3em] uppercase">What We Do</span>
              <div className="w-8 h-0.5 bg-[#c8963e]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628]">Our Objectives</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Road & Pavements Projects",
              "Drainage & Retaining Structures",
              "Bridge Structures & Pilling",
              "Sewerage Works & Water Supply",
              "General Engineering Works",
              "General Buildings & Maintenance",
              "General Electric Works",
              "Concrete Repairs & Water Proofing",
              "Supply of Building Material",
            ].map((objective, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white p-6 border border-gray-100 hover:border-[#c8963e]/30 transition-all group"
              >
                <div className="w-10 h-10 bg-[#0a1628] group-hover:bg-[#c8963e] flex items-center justify-center mb-4 transition-colors">
                  <div className="w-2 h-2 bg-[#c8963e] group-hover:bg-white rotate-45 transition-colors" />
                </div>
                <p className="font-medium text-[#0a1628]">{objective}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Staff */}
            <div>
              <h3 className="text-2xl font-bold text-[#0a1628] mb-6 flex items-center gap-3">
                <Users className="w-6 h-6 text-[#c8963e]" />
                Our Team
              </h3>
              <div className="bg-white border border-gray-100 p-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-[#6b7b8d]">Engineers</span>
                    <span className="font-semibold text-[#0a1628]">1</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-[#6b7b8d]">Sub Engineers</span>
                    <span className="font-semibold text-[#0a1628]">1</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-[#6b7b8d]">Supervisors</span>
                    <span className="font-semibold text-[#0a1628]">2</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-[#6b7b8d]">Operators</span>
                    <span className="font-semibold text-[#0a1628]">7</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-[#6b7b8d]">Drivers</span>
                    <span className="font-semibold text-[#0a1628]">3</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-[#6b7b8d]">Labour</span>
                    <span className="font-semibold text-[#0a1628]">6</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Machinery */}
            <div>
              <h3 className="text-2xl font-bold text-[#0a1628] mb-6 flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#c8963e]" />
                Equipment Fleet
              </h3>
              <div className="bg-white border border-gray-100 p-6">
                <div className="space-y-3 text-sm">
                  {[
                    "Excavator",
                    "Tractor",
                    "Crush Machine",
                    "Lift Machine (2 units)",
                    "Road Roller",
                    "Water Tankers (2 units)",
                    "Concrete Vibrators (3 units)",
                    "Centering/Shuttering (10,000 sq ft)",
                  ].map((machine, i) => (
                    <div key={i} className="flex items-center gap-3 pb-2 border-b border-gray-50">
                      <div className="w-1.5 h-1.5 bg-[#c8963e] rotate-45 shrink-0" />
                      <span className="text-[#6b7b8d]">{machine}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
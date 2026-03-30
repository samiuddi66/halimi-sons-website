import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, Shield, Award, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroBanner() {
  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden blueprint-bg">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
          alt="Construction site"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/98 via-[#0a1628]/85 to-[#0a1628]/60" />
      </div>

      {/* Blueprint Grid Decorations */}
      <div className="absolute top-20 right-20 w-80 h-80 border-2 border-[#c8963e]/30 rotate-45 hidden lg:block" />
      <div className="absolute bottom-20 right-40 w-56 h-56 border border-[#c8963e]/20 rotate-12 hidden lg:block" />
      <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-[#c8963e]/60 rotate-45 hidden lg:block" />
      <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-[#c8963e]/40 rotate-45 hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-0.5 bg-[#c8963e]" />
            <span className="text-[#c8963e] text-sm font-bold tracking-[0.35em] uppercase">
              Est. 2018 — PEC Registered C4/E Category
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.02] mb-8 tracking-tight">
            Building
            <br />
            <span className="text-[#c8963e]">Excellence For</span>
            <br />
            The Next Generation
          </h1>

          <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-12 max-w-xl font-medium">
            Quality construction services registered with Pakistan Engineering Council. 
            Serving Khyber Pakhtunkhwa with infrastructure and building projects.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              to={createPageUrl("Contact")}
              className="inline-flex items-center justify-center gap-3 bg-[#c8963e] hover:bg-[#0a1628] text-white px-10 py-5 text-sm font-bold tracking-[0.12em] transition-all group shadow-2xl hover:shadow-[#c8963e]/50 border-2 border-transparent hover:border-[#c8963e]"
            >
              REQUEST A QUOTE
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link
              to={createPageUrl("Projects")}
              className="inline-flex items-center justify-center gap-3 border-2 border-[#c8963e]/50 hover:bg-[#c8963e] text-white px-10 py-5 text-sm font-bold tracking-[0.12em] transition-all hover:border-[#c8963e]"
            >
              VIEW PROJECTS
            </Link>
          </div>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-0 max-w-3xl border-t-2 border-[#c8963e]/30 pt-8"
        >
          {[
            { icon: Shield, value: "PEC C4/E", label: "Licensed Contractor" },
            { icon: Award, value: "2018", label: "Established" },
            { icon: Clock, value: "100%", label: "Quality Focused" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`flex items-center gap-5 py-6 px-8 ${
                i > 0 ? "sm:border-l-2 border-t-2 sm:border-t-0 border-[#c8963e]/20" : ""
              }`}
            >
              <stat.icon className="w-6 h-6 text-[#c8963e]" />
              <div>
                <div className="text-3xl font-black text-white tracking-tight">{stat.value}</div>
                <div className="text-xs text-white/50 tracking-[0.15em] uppercase mt-1 font-semibold">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
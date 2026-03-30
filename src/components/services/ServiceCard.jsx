import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ServiceCard({ icon: Icon, title, description, features, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white border-2 border-gray-200 hover:border-[#c8963e] transition-all hover:shadow-2xl p-10"
    >
      <div className="w-20 h-20 bg-[#0a1628] group-hover:bg-[#c8963e] flex items-center justify-center mb-8 transition-all border-2 border-[#c8963e]/20">
        <Icon className="w-10 h-10 text-[#c8963e] group-hover:text-white transition-colors" />
      </div>
      
      <h3 className="text-2xl font-black text-[#0a1628] mb-4 tracking-tight">{title}</h3>
      
      <p className="text-[#6b7b8d] leading-relaxed mb-6 font-medium">{description}</p>
      
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-3 text-sm text-[#0a1628]">
            <div className="w-1.5 h-1.5 bg-[#c8963e] rotate-45 shrink-0" />
            <span className="font-medium">{feature}</span>
          </li>
        ))}
      </ul>
      
      <button className="flex items-center gap-3 text-[#c8963e] font-bold text-sm tracking-[0.1em] uppercase group-hover:gap-5 transition-all">
        LEARN MORE
        <ArrowRight className="w-5 h-5" />
      </button>
    </motion.div>
  );
}
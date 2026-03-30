import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Building2, Home, Factory, Wrench, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const SERVICES = [
  { icon: Building2, title: "Road & Pavements Projects", desc: "Construction of roads, drainage, retaining structures, and bridge projects." },
  { icon: Home, title: "General Buildings & Maintenance", desc: "Residential and commercial building construction projects across KP." },
  { icon: Factory, title: "Sewerage & Water Supply", desc: "Infrastructure development for water supply and sewerage systems." },
  { icon: Wrench, title: "General Electric Works", desc: "Electrical installations and general engineering works for various projects." },
];

export default function ServicesPreview() {
  return (
    <section className="py-28 bg-gray-50 border-t-2 border-gray-200">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-0.5 bg-[#c8963e]" />
              <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">What We Do</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a1628] tracking-tight">Our Core Services</h2>
          </div>
          <Link to={createPageUrl("Services")} className="text-[#c8963e] text-sm font-semibold tracking-wider flex items-center gap-2 hover:gap-3 transition-all">
            VIEW ALL SERVICES <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white p-10 border-2 border-gray-200 hover:border-[#c8963e] transition-all hover:shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-0 bg-[#c8963e] group-hover:h-full transition-all duration-500" />
              <div className="w-16 h-16 bg-[#0a1628] flex items-center justify-center mb-8 border-2 border-[#c8963e]/20">
                <service.icon className="w-7 h-7 text-[#c8963e]" />
              </div>
              <h3 className="font-black text-[#0a1628] text-xl mb-4 tracking-tight">{service.title}</h3>
              <p className="text-[#6b7b8d] text-sm leading-relaxed font-medium">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
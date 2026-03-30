import React from "react";
import { motion } from "framer-motion";
import { Building2, HardHat, Briefcase } from "lucide-react";
import ProjectGallery from "@/components/projects/ProjectGallery";

export default function Projects() {
  return (
    <div>
      {/* Header */}
      <section className="blueprint-bg py-32 relative overflow-hidden border-b-2 border-[#c8963e]/30">
        <div className="absolute bottom-0 left-0 w-72 h-72 border border-white/5 rotate-12 -translate-x-36 translate-y-36" />
        <div className="max-w-7xl mx-auto px-8 relative">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-0.5 bg-[#c8963e]" />
            <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Our Portfolio</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight">Projects</h1>
          <p className="text-white/50 text-lg mt-4 max-w-2xl">
            Halimi & Sons Construction Company has successfully executed projects for government departments and private sectors across Khyber Pakhtunkhwa.
          </p>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="flex items-center gap-4 justify-center mb-5">
              <div className="w-12 h-0.5 bg-[#c8963e]" />
              <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Completed Work</span>
              <div className="w-12 h-0.5 bg-[#c8963e]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a1628] tracking-tight mb-6">
              Project Gallery
            </h2>
            <p className="text-[#6b7b8d] max-w-2xl mx-auto leading-relaxed font-medium">
              Explore our completed projects showcasing before and after transformations across residential, commercial, and renovation sectors.
            </p>
          </div>

          <ProjectGallery />
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-20 bg-gray-50 border-t-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Building2, title: "Government Projects", desc: "Communication & Works, Irrigation, Local Government departments" },
              { icon: HardHat, title: "Infrastructure", desc: "Rehabilitation of PTV Booster Cherat, Allied Bank projects" },
              { icon: Briefcase, title: "Private Sector", desc: "Residential projects in DHA Peshawar, Regi Model Town, Hayatabad and commercial projects" },
            ].map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 border border-gray-100 hover:border-[#c8963e]/20 transition-all hover:shadow-lg group"
              >
                <div className="w-14 h-14 bg-[#0a1628] group-hover:bg-[#c8963e] flex items-center justify-center mb-6 transition-colors">
                  <cat.icon className="w-6 h-6 text-[#c8963e] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-[#0a1628] mb-3">{cat.title}</h3>
                <p className="text-[#6b7b8d] text-sm leading-relaxed">{cat.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Sectors Served */}
          <div className="bg-gray-50 p-12">
            <div className="text-center mb-12">
              <div className="flex items-center gap-3 justify-center mb-4">
                <div className="w-8 h-0.5 bg-[#c8963e]" />
                <span className="text-[#c8963e] text-xs font-semibold tracking-[0.3em] uppercase">Sectors We Serve</span>
                <div className="w-8 h-0.5 bg-[#c8963e]" />
              </div>
              <h2 className="text-3xl font-bold text-[#0a1628]">Project Experience</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                "Communication & Works Department",
                "Irrigation Department",
                "Local Government and Rural Development",
                "Rehabilitation of PTV Booster Cherat",
                "Allied Bank Limited Projects",
                "Residential Projects (DHA Peshawar, Regi Model Town, Hayatabad)",
                "Commercial Projects (Private Sector)",
                "General Building & Maintenance Works",
              ].map((sector, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 bg-white p-4 border border-gray-100"
                >
                  <div className="w-2 h-2 bg-[#c8963e] rotate-45 shrink-0" />
                  <span className="text-[#0a1628] font-medium text-sm">{sector}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#0a1628] mb-4">Ready to Start Your Project?</h2>
          <p className="text-[#6b7b8d] mb-8 max-w-2xl mx-auto">
            Halimi & Sons Construction Company is equipped with modern machinery, experienced staff, and 
            PEC certification to handle your construction needs.
          </p>
        </div>
      </section>
    </div>
  );
}
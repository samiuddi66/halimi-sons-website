import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Building2, Home, Factory, Wrench, HardHat, Ruler, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import ServiceCard from "@/components/services/ServiceCard";

const SERVICES = [
  {
    icon: Building2,
    title: "Road & Pavements Projects",
    desc: "We execute infrastructure projects including road construction, pavements, and related civil works. Our expertise covers sub-grade preparation, base courses, and rigid/flexible pavement systems.",
    features: ["Road Construction", "Pavement Works", "Sub-base & Base Course", "Asphalt Works"],
  },
  {
    icon: Wrench,
    title: "Drainage & Retaining Structures",
    desc: "Specialized in drainage systems and retaining wall construction. We ensure proper water management and soil retention for infrastructure projects across challenging terrains.",
    features: ["Drainage Systems", "Retaining Walls", "Water Management", "Structural Support"],
  },
  {
    icon: Factory,
    title: "Bridge Structures & Pilling",
    desc: "Construction of bridge structures with advanced pilling techniques. Our team handles elevated structures, foundation work, and structural integrity for transport infrastructure.",
    features: ["Bridge Construction", "Pilling Works", "Foundation Engineering", "Structural Analysis"],
  },
  {
    icon: HardHat,
    title: "Sewerage Works & Water Supply",
    desc: "Complete sewerage and water supply infrastructure solutions. We design and construct systems that serve communities with reliable water distribution and waste management.",
    features: ["Water Supply Systems", "Sewerage Networks", "Pipeline Installation", "Pump Stations"],
  },
  {
    icon: Home,
    title: "General Buildings & Maintenance",
    desc: "Construction of residential and commercial buildings. We handle projects from government departments to private sector developments including maintenance and repair works.",
    features: ["Residential Construction", "Commercial Buildings", "Building Maintenance", "Repair Works"],
  },
  {
    icon: Ruler,
    title: "General Electric Works",
    desc: "Comprehensive electrical installations and engineering works. Our team provides electrical solutions for construction projects including concrete repairs and waterproofing services.",
    features: ["Electrical Installations", "Concrete Repairs", "Waterproofing", "Building Materials Supply"],
  },
];

export default function Services() {
  return (
    <div>
      {/* Page Header */}
      <section className="blueprint-bg py-32 relative overflow-hidden border-b-2 border-[#c8963e]/30">
        <div className="absolute top-0 right-0 w-96 h-96 border border-[#c8963e]/10 rotate-45 translate-x-48 -translate-y-48" />
        <div className="max-w-7xl mx-auto px-8 relative">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-0.5 bg-[#c8963e]" />
            <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Our Expertise</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight">Services</h1>
          <p className="text-white/50 text-lg mt-4 max-w-xl">
            We provide construction services to government departments and private sectors across Khyber Pakhtunkhwa.
          </p>
        </div>
      </section>

      {/* Featured Service Cards */}
      <section className="py-28 bg-gray-50 border-t-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="flex items-center gap-4 justify-center mb-5">
              <div className="w-12 h-0.5 bg-[#c8963e]" />
              <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Core Offerings</span>
              <div className="w-12 h-0.5 bg-[#c8963e]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a1628] tracking-tight mb-6">
              Featured Services
            </h2>
            <p className="text-[#6b7b8d] max-w-2xl mx-auto leading-relaxed font-medium">
              Specialized construction services for residential, commercial, and renovation projects across Khyber Pakhtunkhwa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              icon={Home}
              title="Residential Construction"
              description="Quality housing construction for private sector projects including custom homes and residential developments."
              features={[
                "DHA Peshawar Projects",
                "Regi Model Town Development",
                "Hayatabad Housing",
                "Custom Home Building",
              ]}
              index={0}
            />
            <ServiceCard
              icon={Building2}
              title="Commercial Projects"
              description="Commercial building construction with modern design and structural integrity for business operations."
              features={[
                "Office Buildings",
                "Retail Spaces",
                "Commercial Plazas",
                "Multi-Story Structures",
              ]}
              index={1}
            />
            <ServiceCard
              icon={Wrench}
              title="Renovation Work"
              description="Complete renovation and repair services including structural upgrades, waterproofing, and modernization."
              features={[
                "Allied Bank Renovations",
                "Building Maintenance",
                "Concrete Repairs",
                "Waterproofing Solutions",
              ]}
              index={2}
            />
          </div>
        </div>
      </section>

      {/* All Services Grid */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="flex items-center gap-4 justify-center mb-5">
              <div className="w-12 h-0.5 bg-[#c8963e]" />
              <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Complete Solutions</span>
              <div className="w-12 h-0.5 bg-[#c8963e]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a1628] tracking-tight">
              All Services
            </h2>
          </div>

          <div className="space-y-10">
            {SERVICES.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 p-10 md:p-14 border-2 hover:border-[#c8963e] transition-all group shadow-sm hover:shadow-xl ${
                  i % 2 === 0 ? "bg-white border-gray-200" : "bg-gray-50 border-gray-300"
                }`}
              >
                <div className="lg:col-span-1 flex items-start">
                  <div className="w-16 h-16 bg-[#0a1628] group-hover:bg-[#c8963e] flex items-center justify-center transition-colors border-2 border-[#c8963e]/20">
                    <service.icon className="w-7 h-7 text-[#c8963e] group-hover:text-white transition-colors" />
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <h3 className="text-3xl font-black text-[#0a1628] mb-5 tracking-tight">{service.title}</h3>
                  <p className="text-[#6b7b8d] leading-relaxed">{service.desc}</p>
                </div>
                <div className="lg:col-span-5">
                  <div className="grid grid-cols-2 gap-3">
                    {service.features.map((feature, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-[#c8963e] rotate-45 shrink-0" />
                        <span className="text-[#0a1628] font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#0a1628] mb-4">Need a Tailored Solution?</h2>
          <p className="text-[#6b7b8d] mb-8">Let's discuss your project requirements and build something extraordinary together.</p>
          <Link
            to={createPageUrl("Contact")}
            className="inline-flex items-center gap-3 bg-[#c8963e] hover:bg-[#b8862e] text-white px-10 py-4 text-sm font-semibold tracking-wider transition-all group"
          >
            GET IN TOUCH <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
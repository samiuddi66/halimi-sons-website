import React from "react";
import { motion } from "framer-motion";
import { Shield, CheckCircle2, FileCheck, Award } from "lucide-react";

export default function Testimonials() {
  return (
    <div>
      {/* Header */}
      <section className="blueprint-bg py-32 relative overflow-hidden border-b-2 border-[#c8963e]/30">
        <div className="absolute bottom-0 right-0 w-80 h-80 border border-[#c8963e]/10 -rotate-12 translate-x-40 translate-y-40" />
        <div className="max-w-7xl mx-auto px-8 relative">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-0.5 bg-[#c8963e]" />
            <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Credentials</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight">Certifications & Trust</h1>
          <p className="text-white/50 text-lg mt-4 max-w-xl">
            Halimi & Sons Construction Company maintains high standards with proper licensing and clean track record.
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center gap-3 justify-center mb-4">
              <div className="w-8 h-0.5 bg-[#c8963e]" />
              <span className="text-[#c8963e] text-xs font-semibold tracking-[0.3em] uppercase">Official Credentials</span>
              <div className="w-8 h-0.5 bg-[#c8963e]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628]">Licensed & Registered</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "PEC License", detail: "Category C4/E", number: "License No: 21986" },
              { icon: FileCheck, title: "National Tax Number", detail: "FBR Registered", number: "Active Status" },
              { icon: Award, title: "KPRA Registration", detail: "Provincial Authority", number: "Construction Services" },
              { icon: CheckCircle2, title: "Clean Record", detail: "Never Blacklisted", number: "Verified Status" },
            ].map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 bg-white border border-gray-100 hover:border-[#c8963e]/30 hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-[#0a1628] flex items-center justify-center mx-auto mb-6" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}>
                  <cert.icon className="w-6 h-6 text-[#c8963e]" />
                </div>
                <h3 className="font-bold text-lg text-[#0a1628] mb-2">{cert.title}</h3>
                <p className="text-sm text-[#6b7b8d] mb-1">{cert.detail}</p>
                <p className="text-xs text-[#c8963e] font-semibold tracking-wider uppercase">{cert.number}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Affidavit Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white border-2 border-[#c8963e]/20 p-12 text-center">
            <Shield className="w-16 h-16 text-[#c8963e] mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Company Affidavit</h2>
            <div className="bg-gray-50 p-8 border border-gray-200 text-left mb-6">
              <p className="text-[#0a1628] leading-relaxed italic">
                "It is certified that M/S Halimi & Sons Construction Company (Govt. Contractor) 
                has never been blacklisted by any Government/Semi Government Organization in the past 
                and further do hereby certify that we are not involved in any kind of litigation etc 
                with our clients/Department."
              </p>
            </div>
            <div className="text-sm text-[#6b7b8d]">
              <p className="font-semibold text-[#0a1628] mb-1">Engr. Ijlal</p>
              <p>Managing Director</p>
              <p>Halimi & Sons Construction Company</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Trust Note */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Building Trust Through Quality Work</h2>
          <p className="text-[#6b7b8d] leading-relaxed">
            While we let our work speak for itself, our commitment to quality and professional standards 
            is evidenced by our clean track record, proper licensing, and registration with all relevant 
            authorities. We serve both government departments and private sector clients with equal dedication.
          </p>
        </div>
      </section>
    </div>
  );
}
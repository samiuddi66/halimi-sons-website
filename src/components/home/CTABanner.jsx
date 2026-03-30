import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="relative py-32 blueprint-bg overflow-hidden border-t-2 border-[#c8963e]/30">
      {/* Geometric shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 border border-[#c8963e]/10 rotate-45 translate-x-48 -translate-y-48" />
      <div className="absolute bottom-0 left-0 w-64 h-64 border border-white/5 -rotate-12 -translate-x-32 translate-y-32" />
      <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-[#c8963e]/30 rotate-45" />

      <div className="relative max-w-4xl mx-auto px-8 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">
          Ready to Start Your Next
          <span className="text-[#c8963e]"> Project?</span>
        </h2>
        <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto">
          From concept to completion, our team is ready to bring your vision to life. 
          Get in touch today for a free consultation and estimate.
        </p>
        <Link
          to={createPageUrl("Contact")}
          className="inline-flex items-center gap-4 bg-[#c8963e] hover:bg-white hover:text-[#0a1628] text-white px-12 py-6 text-sm font-bold tracking-[0.12em] transition-all group shadow-2xl hover:shadow-white/20 border-2 border-transparent hover:border-[#c8963e]"
        >
          REQUEST A FREE QUOTE
          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
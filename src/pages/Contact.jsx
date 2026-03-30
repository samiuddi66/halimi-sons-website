import React from "react";
import QuoteForm from "@/components/contact/QuoteForm";
import OfficeDetails from "@/components/contact/OfficeDetails";
import TestimonialsRotator from "@/components/contact/TestimonialsRotator";
import { CheckCircle2 } from "lucide-react";

export default function Contact() {
  return (
    <div>
      {/* Header */}
      <section className="blueprint-bg py-32 relative overflow-hidden border-b-2 border-[#c8963e]/30">
        <div className="absolute top-0 right-0 w-64 h-64 border border-[#c8963e]/10 rotate-45 translate-x-32 -translate-y-32" />
        <div className="max-w-7xl mx-auto px-8 relative">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-0.5 bg-[#c8963e]" />
            <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Get In Touch</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight">Contact Us</h1>
          <p className="text-white/50 text-lg mt-4 max-w-xl">
            Ready to start your project? Request a free consultation and estimate from our team.
          </p>
        </div>
      </section>

      {/* Office Details */}
      <section className="bg-white border-b-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <OfficeDetails />
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Left Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-0.5 bg-[#c8963e]" />
                <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Request Quote</span>
              </div>
              <h2 className="text-4xl font-black text-[#0a1628] mb-8 tracking-tight">
                Let's Build Your<br />Next Project
              </h2>
              <p className="text-[#6b7b8d] leading-relaxed mb-10 font-medium">
                Fill out the form with your project details and our engineering team will provide you 
                with a comprehensive proposal and timeline.
              </p>
              <div className="space-y-5">
                {[
                  "Free project consultation",
                  "Detailed cost estimation",
                  "Timeline and planning",
                  "Engineer-led execution",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-[#c8963e]/10 border-2 border-[#c8963e] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-[#c8963e]" />
                    </div>
                    <span className="text-sm font-bold text-[#0a1628] tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white border-t-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <div className="flex items-center gap-4 justify-center mb-5">
              <div className="w-12 h-0.5 bg-[#c8963e]" />
              <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Find Us</span>
              <div className="w-12 h-0.5 bg-[#c8963e]" />
            </div>
            <h2 className="text-4xl font-black text-[#0a1628] tracking-tight mb-4">Our Location</h2>
            <p className="text-[#6b7b8d] font-medium">Tajabad, Street No 3, End House, Peshawar, KP, Pakistan</p>
          </div>

          <div className="border-4 border-gray-200 overflow-hidden aspect-[21/9]">
            <iframe
              title="HALIMI & SONS location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212880.22018483448!2d71.3489816!3d34.0151376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d917b90f0303ed%3A0x4ba9c92e5b0ec134!2sPeshawar%2C%20Khyber%20Pakhtunkhwa%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-28 bg-gray-50 border-t-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="flex items-center gap-4 justify-center mb-5">
              <div className="w-12 h-0.5 bg-[#c8963e]" />
              <span className="text-[#c8963e] text-xs font-bold tracking-[0.35em] uppercase">Client Voices</span>
              <div className="w-12 h-0.5 bg-[#c8963e]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a1628] tracking-tight">
              What Our Clients Say
            </h2>
          </div>

          <TestimonialsRotator />
        </div>
      </section>
    </div>
  );
}
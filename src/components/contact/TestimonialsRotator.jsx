import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Muhammad Asif",
    role: "Homeowner",
    project: "DHA Peshawar Residence",
    text: "Halimi & Sons completed our home construction with excellent quality. The team was professional, the timeline was respected, and the craftsmanship exceeded our expectations.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 2,
    name: "Sadia Khan",
    role: "Business Owner",
    project: "Commercial Plaza, Hayatabad",
    text: "Very satisfied with their work on our commercial building. Engineer Ijlal and his team maintained high standards throughout the project. Highly recommended for commercial work.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=45",
  },
  {
    id: 3,
    name: "Ahmed Raza",
    role: "Property Developer",
    project: "Regi Model Town",
    text: "Professional service from start to finish. Their attention to structural details and quality materials made a significant difference. Will definitely work with them again.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=33",
  },
];

export default function TestimonialsRotator() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const navigate = (newDirection) => {
    setDirection(newDirection);
    setCurrent((prev) => {
      if (newDirection === 1) {
        return (prev + 1) % TESTIMONIALS.length;
      } else {
        return prev === 0 ? TESTIMONIALS.length - 1 : prev - 1;
      }
    });
  };

  const testimonial = TESTIMONIALS[current];

  return (
    <div className="relative bg-gray-50 border-2 border-gray-200 p-12 md:p-16">
      <Quote className="w-16 h-16 text-[#c8963e]/20 absolute top-8 right-8" />
      
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Rating */}
          <div className="flex gap-2 justify-center mb-8">
            {Array.from({ length: testimonial.rating }).map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-[#c8963e] text-[#c8963e]" />
            ))}
          </div>

          {/* Testimonial Text */}
          <p className="text-[#0a1628] text-xl md:text-2xl leading-relaxed mb-10 font-medium italic">
            "{testimonial.text}"
          </p>

          {/* Author */}
          <div className="flex items-center justify-center gap-6">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-16 h-16 rounded-full border-2 border-[#c8963e]"
            />
            <div className="text-left">
              <p className="font-black text-[#0a1628] text-lg tracking-tight">{testimonial.name}</p>
              <p className="text-sm text-[#6b7b8d] font-medium">{testimonial.role}</p>
              <p className="text-xs text-[#c8963e] tracking-wider uppercase font-bold mt-1">{testimonial.project}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4 mt-12">
        <button
          onClick={() => navigate(-1)}
          className="w-12 h-12 border-2 border-gray-300 hover:border-[#c8963e] hover:bg-[#c8963e] text-[#0a1628] hover:text-white flex items-center justify-center transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`w-3 h-3 rotate-45 transition-all ${
                i === current ? "bg-[#c8963e] scale-125" : "bg-gray-300 hover:bg-[#c8963e]/50"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => navigate(1)}
          className="w-12 h-12 border-2 border-gray-300 hover:border-[#c8963e] hover:bg-[#c8963e] text-[#0a1628] hover:text-white flex items-center justify-center transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
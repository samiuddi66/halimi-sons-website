import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Image as ImageIcon } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "DHA Peshawar Residential Complex",
    category: "residential",
    location: "DHA Peshawar",
    timeline: "6 Months",
    year: "2024",
    description: "Modern residential construction project featuring quality materials and contemporary design standards.",
    beforeImage: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: 2,
    title: "Hayatabad Commercial Plaza",
    category: "commercial",
    location: "Hayatabad, Peshawar",
    timeline: "8 Months",
    year: "2023",
    description: "Multi-story commercial building with modern facade and structural excellence for business operations.",
    beforeImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
  },
  {
    id: 3,
    title: "Regi Model Town Housing",
    category: "residential",
    location: "Regi Model Town",
    timeline: "5 Months",
    year: "2024",
    description: "Quality housing development with modern amenities and infrastructure for comfortable family living.",
    beforeImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    id: 4,
    title: "Allied Bank Branch Renovation",
    category: "renovation",
    location: "Peshawar",
    timeline: "3 Months",
    year: "2023",
    description: "Complete renovation and upgrade of banking facility including electrical, structural, and interior improvements.",
    beforeImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
  },
  {
    id: 5,
    title: "Private Commercial Center",
    category: "commercial",
    location: "Peshawar",
    timeline: "10 Months",
    year: "2022",
    description: "Large-scale commercial construction with retail and office spaces built to modern standards.",
    beforeImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1577495508326-19a1b3cf65b7?w=800&q=80",
  },
  {
    id: 6,
    title: "Residential Renovation Project",
    category: "renovation",
    location: "Hayatabad",
    timeline: "4 Months",
    year: "2024",
    description: "Comprehensive home renovation including structural repairs, waterproofing, and modern finishes.",
    beforeImage: "https://images.unsplash.com/photo-1598228723793-52759bba239c?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "renovation", label: "Renovation" },
];

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = activeCategory === "all" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-8 py-3 text-sm font-bold tracking-[0.1em] uppercase transition-all border-2 ${
              activeCategory === cat.id
                ? "bg-[#c8963e] text-white border-[#c8963e]"
                : "bg-white text-[#0a1628] border-gray-200 hover:border-[#c8963e]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border-2 border-gray-200 hover:border-[#c8963e] transition-all hover:shadow-2xl group"
            >
              {/* Before/After Images */}
              <div 
                className="relative h-80 overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="absolute inset-0 grid grid-cols-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.beforeImage}
                      alt="Before"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1.5 text-xs font-bold tracking-wider">
                      BEFORE
                    </div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src={project.afterImage}
                      alt="After"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-[#c8963e] text-white px-3 py-1.5 text-xs font-bold tracking-wider">
                      AFTER
                    </div>
                  </div>
                </div>
                
                {/* Center Divider */}
                <div className="absolute inset-y-0 left-1/2 w-1 bg-white -ml-0.5 flex items-center justify-center">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <ImageIcon className="w-5 h-5 text-[#c8963e]" />
                  </div>
                </div>
                
                {/* Hover Overlay */}
                {hoveredProject === project.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-[#0a1628]/90 flex items-center justify-center"
                  >
                    <div className="text-center text-white p-6">
                      <ImageIcon className="w-12 h-12 text-[#c8963e] mx-auto mb-3" />
                      <p className="text-sm font-semibold tracking-wider">Click to view full details</p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Project Info */}
              <div className="p-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-[#c8963e]/10 text-[#c8963e] px-3 py-1 text-xs font-bold tracking-wider uppercase">
                    {project.category}
                  </span>
                  <span className="text-[#6b7b8d] text-sm">{project.year}</span>
                </div>
                
                <h3 className="text-2xl font-black text-[#0a1628] mb-3 tracking-tight">
                  {project.title}
                </h3>
                
                <p className="text-[#6b7b8d] text-sm leading-relaxed mb-6 font-medium">
                  {project.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-100">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-[#c8963e]" />
                    <span className="text-[#0a1628] font-medium">{project.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-[#c8963e]" />
                    <span className="text-[#0a1628] font-medium">{project.timeline}</span>
                  </div>
                </div>
                
                <button className="flex items-center gap-3 text-[#c8963e] font-bold text-sm tracking-[0.1em] uppercase group-hover:gap-5 transition-all">
                  VIEW DETAILS
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
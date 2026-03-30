import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, Phone, Mail, MapPin, ChevronUp } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", page: "Home" },
  { label: "Services", page: "Services" },
  { label: "Projects", page: "Projects" },
  { label: "About", page: "About" },
  { label: "Testimonials", page: "Testimonials" },
  { label: "Contact", page: "Contact" },
];

export default function Layout({ children, currentPageName }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      <style>{`
        :root {
          --navy: #0a1628;
          --navy-light: #162a4a;
          --steel: #6b7b8d;
          --steel-light: #9aa7b4;
          --accent: #c8963e;
          --accent-light: #e0b96e;
        }
        
        /* Blueprint Grid Pattern */
        .blueprint-bg {
          background-color: #0a1628;
          background-image: 
            linear-gradient(rgba(200, 150, 62, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200, 150, 62, 0.03) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        
        .blueprint-line {
          position: relative;
        }
        
        .blueprint-line::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, 
            transparent 0%, 
            rgba(200, 150, 62, 0.3) 20%, 
            rgba(200, 150, 62, 0.6) 50%, 
            rgba(200, 150, 62, 0.3) 80%, 
            transparent 100%);
        }
      `}</style>

      {/* Top Bar */}
      <div className="bg-[#0a1628] text-white/70 text-xs hidden md:block border-b border-[#c8963e]/10">
        <div className="max-w-7xl mx-auto px-8 py-3 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> 0333-5985979</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3 h-3" /> Ijlalkakakhel@yahoo.com</span>
          </div>
          <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Tajabad, Street No 3, Peshawar, KP</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 border-b ${scrolled ? "bg-white/98 backdrop-blur-md shadow-xl border-gray-200" : "bg-white border-gray-100"}`}>
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-24">
          <Link to={createPageUrl("Home")} className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#0a1628] flex items-center justify-center border-2 border-[#c8963e]/20" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}>
              <span className="text-[#c8963e] font-bold text-base">H</span>
            </div>
            <div>
              <div className="font-bold text-[#0a1628] text-xl tracking-[0.15em] leading-none">HALIMI & SONS</div>
              <div className="text-[9px] tracking-[0.4em] text-[#6b7b8d] uppercase mt-0.5">Construction Company</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.page}
                to={createPageUrl(item.page)}
                className={`px-5 py-3 text-sm font-bold tracking-[0.1em] transition-all relative group ${
                  currentPageName === item.page ? "text-[#0a1628]" : "text-[#6b7b8d] hover:text-[#0a1628]"
                }`}
              >
                {item.label.toUpperCase()}
                <span className={`absolute bottom-0 left-0 right-0 h-1 bg-[#c8963e] transition-all duration-300 ${
                  currentPageName === item.page ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`} />
              </Link>
            ))}
            <Link
              to={createPageUrl("Contact")}
              className="ml-6 bg-[#c8963e] hover:bg-[#0a1628] text-white px-8 py-3.5 text-sm font-bold tracking-[0.12em] transition-all shadow-lg hover:shadow-xl border-2 border-transparent hover:border-[#c8963e]"
            >
              GET A QUOTE
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-[#0a1628]">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t shadow-lg">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.page}
                to={createPageUrl(item.page)}
                onClick={() => setMobileOpen(false)}
                className={`block px-6 py-3.5 text-sm font-medium tracking-wide border-b border-gray-100 ${
                  currentPageName === item.page ? "text-[#c8963e] bg-gray-50" : "text-[#0a1628]"
                }`}
              >
                {item.label.toUpperCase()}
              </Link>
            ))}
            <div className="p-4">
              <Link
                to={createPageUrl("Contact")}
                onClick={() => setMobileOpen(false)}
                className="block text-center bg-[#c8963e] text-white py-3 text-sm font-semibold tracking-wide"
              >
                GET A QUOTE
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Page Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="blueprint-bg text-white border-t-2 border-[#c8963e]/20">
        <div className="max-w-7xl mx-auto px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#c8963e] flex items-center justify-center" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}>
                  <span className="text-white font-bold text-sm">H</span>
                </div>
                <div>
                  <div className="font-bold text-lg tracking-wider leading-none">HALIMI & SONS</div>
                  <div className="text-[8px] tracking-[0.3em] text-white/50 uppercase">Construction Co.</div>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                We build for the next generation. Established in 2018 and registered with Pakistan Engineering Council.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-sm tracking-wider mb-6 text-[#c8963e]">QUICK LINKS</h4>
              <div className="space-y-3">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.page}
                    to={createPageUrl(item.page)}
                    className="block text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-sm tracking-wider mb-6 text-[#c8963e]">OUR SERVICES</h4>
              <div className="space-y-3 text-white/50 text-sm">
                <p>Road & Pavements</p>
                <p>Bridge Structures</p>
                <p>General Buildings</p>
                <p>Water Supply & Sewerage</p>
                <p>General Electric Works</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-sm tracking-wider mb-6 text-[#c8963e]">CONTACT INFO</h4>
              <div className="space-y-4 text-sm text-white/50">
                <p className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 text-[#c8963e] shrink-0" />Tajabad, Street No 3, End House<br/>Peshawar, KP, Pakistan</p>
                <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#c8963e] shrink-0" />0333-5985979</p>
                <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#c8963e] shrink-0" />Ijlalkakakhel@yahoo.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t-2 border-[#c8963e]/10 blueprint-line">
          <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row justify-between items-center text-white/40 text-xs tracking-wider">
            <p>© 2026 Halimi & Sons Construction Company. All rights reserved.</p>
            <p className="mt-2 md:mt-0">We build for the next generation.</p>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-[#c8963e] text-white flex items-center justify-center shadow-lg hover:bg-[#b8862e] transition-colors"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
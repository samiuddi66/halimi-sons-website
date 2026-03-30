import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const CONTACT_INFO = [
  { 
    icon: Phone, 
    label: "Phone", 
    value: "0333-5985979", 
    sublabel: "Engr. Ijlal Kakakhel" 
  },
  { 
    icon: Mail, 
    label: "Email", 
    value: "Ijlalkakakhel@yahoo.com", 
    sublabel: "For project inquiries" 
  },
  { 
    icon: MapPin, 
    label: "Office Address", 
    value: "Tajabad, Street No 3, End House", 
    sublabel: "Peshawar, KP, Pakistan" 
  },
  { 
    icon: Clock, 
    label: "Registration", 
    value: "PEC License C4/E", 
    sublabel: "Established 2018" 
  },
];

export default function OfficeDetails() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {CONTACT_INFO.map((info, i) => (
        <div key={i} className="bg-white border-2 border-gray-200 p-8 hover:border-[#c8963e] transition-all group">
          <div className="w-16 h-16 bg-[#0a1628] group-hover:bg-[#c8963e] border-2 border-[#c8963e]/20 flex items-center justify-center mb-6 transition-all">
            <info.icon className="w-7 h-7 text-[#c8963e] group-hover:text-white transition-colors" />
          </div>
          <p className="text-xs text-[#6b7b8d] tracking-[0.15em] uppercase mb-2 font-bold">{info.label}</p>
          <p className="font-black text-[#0a1628] text-base mb-2 tracking-tight">{info.value}</p>
          <p className="text-xs text-[#6b7b8d] font-medium">{info.sublabel}</p>
        </div>
      ))}
    </div>
  );
}
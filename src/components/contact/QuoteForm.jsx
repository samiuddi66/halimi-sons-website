import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "@/components/ui/use-toast";

const STORAGE_KEY = "quote_requests_v1";

function safeParseJson(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

export default function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    project_type: "",
    location: "",
    budget: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmed = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      project_type: form.project_type,
      location: form.location.trim(),
      budget: form.budget,
      message: form.message.trim(),
    };

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email);
    if (!emailOk) {
      toast({ variant: "destructive", title: "Invalid email", description: "Please enter a valid email address." });
      return;
    }
    if (trimmed.phone.length < 7) {
      toast({ variant: "destructive", title: "Invalid phone", description: "Please enter a valid phone number." });
      return;
    }

    setIsSubmitting(true);
    try {
      // No-backend handling: persist to localStorage for now.
      const existing = safeParseJson(localStorage.getItem(STORAGE_KEY)) ?? [];
      const next = [
        {
          id: crypto?.randomUUID?.() ?? String(Date.now()),
          createdAt: new Date().toISOString(),
          ...trimmed,
        },
        ...existing,
      ].slice(0, 50);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));

      setSubmitted(true);
      toast({ title: "Request submitted", description: "We’ll contact you within 24–48 hours." });
    } catch {
      toast({
        variant: "destructive",
        title: "Could not submit",
        description: "Please try again. If the issue persists, contact us by phone.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border-2 border-[#c8963e]/20 p-16 text-center"
      >
        <div className="w-20 h-20 bg-green-50 border-2 border-green-500 flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-3xl font-black text-[#0a1628] mb-4 tracking-tight">Request Received!</h3>
        <p className="text-[#6b7b8d] mb-8 font-medium leading-relaxed">
          Thank you for your interest. Our team will review your project details and contact you within 24-48 hours.
        </p>
        <Button
          type="button"
          onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", project_type: "", location: "", budget: "", message: "" }); }}
          className="bg-[#0a1628] hover:bg-[#c8963e] text-white px-8 py-6 text-sm font-bold tracking-[0.12em]"
        >
          Submit Another Request
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border-2 border-gray-200 p-10 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <Label className="text-xs tracking-[0.15em] uppercase text-[#0a1628] font-bold">Full Name *</Label>
          <Input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Enter your full name"
            className="border-2 border-gray-200 focus:border-[#c8963e] focus:ring-[#c8963e] h-14 text-base font-medium"
          />
        </div>
        <div className="space-y-3">
          <Label className="text-xs tracking-[0.15em] uppercase text-[#0a1628] font-bold">Email Address *</Label>
          <Input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="your@email.com"
            className="border-2 border-gray-200 focus:border-[#c8963e] focus:ring-[#c8963e] h-14 text-base font-medium"
          />
        </div>
        <div className="space-y-3">
          <Label className="text-xs tracking-[0.15em] uppercase text-[#0a1628] font-bold">Phone Number *</Label>
          <Input
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="03XX-XXXXXXX"
            className="border-2 border-gray-200 focus:border-[#c8963e] focus:ring-[#c8963e] h-14 text-base font-medium"
          />
        </div>
        <div className="space-y-3">
          <Label className="text-xs tracking-[0.15em] uppercase text-[#0a1628] font-bold">Project Type *</Label>
          <Select value={form.project_type} onValueChange={(v) => setForm({ ...form, project_type: v })}>
            <SelectTrigger className="border-2 border-gray-200 h-14 font-medium">
              <SelectValue placeholder="Select project type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="residential">Residential Construction</SelectItem>
              <SelectItem value="commercial">Commercial Building</SelectItem>
              <SelectItem value="renovation">Renovation & Repair</SelectItem>
              <SelectItem value="road">Road & Pavement</SelectItem>
              <SelectItem value="bridge">Bridge Structure</SelectItem>
              <SelectItem value="water">Water Supply & Sewerage</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <Label className="text-xs tracking-[0.15em] uppercase text-[#0a1628] font-bold">Project Location *</Label>
          <Input
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="City, Area"
            className="border-2 border-gray-200 focus:border-[#c8963e] focus:ring-[#c8963e] h-14 text-base font-medium"
          />
        </div>
        <div className="space-y-3">
          <Label className="text-xs tracking-[0.15em] uppercase text-[#0a1628] font-bold">Estimated Budget</Label>
          <Select value={form.budget} onValueChange={(v) => setForm({ ...form, budget: v })}>
            <SelectTrigger className="border-2 border-gray-200 h-14 font-medium">
              <SelectValue placeholder="Select budget range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="under-5lac">Under 5 Lac</SelectItem>
              <SelectItem value="5lac-20lac">5 Lac - 20 Lac</SelectItem>
              <SelectItem value="20lac-50lac">20 Lac - 50 Lac</SelectItem>
              <SelectItem value="50lac-1cr">50 Lac - 1 Crore</SelectItem>
              <SelectItem value="over-1cr">Over 1 Crore</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-3">
        <Label className="text-xs tracking-[0.15em] uppercase text-[#0a1628] font-bold">Project Details *</Label>
        <Textarea
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Describe your project requirements, timeline, and any specific details..."
          className="border-2 border-gray-200 focus:border-[#c8963e] focus:ring-[#c8963e] min-h-[160px] text-base font-medium"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#c8963e] hover:bg-[#0a1628] text-white h-16 text-sm font-bold tracking-[0.12em] shadow-xl hover:shadow-2xl border-2 border-transparent hover:border-[#c8963e] transition-all"
      >
        <Send className="w-5 h-5 mr-3" />
        {isSubmitting ? "SUBMITTING..." : "SUBMIT QUOTE REQUEST"}
      </Button>
    </form>
  );
}
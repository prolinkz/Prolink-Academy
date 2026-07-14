import React, { useState } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  User, 
  Info 
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    // Basic validation
    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number (e.g., +92 300 1234567).";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required.";
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    }, 1500);
  };

  return (
    <div className="pt-20">
      {/* 1. Page Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950/20 text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-xs font-bold text-orange-400 uppercase tracking-widest block animate-pulse">Get In Touch</span>
          <h1 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-tight text-white">
            Contact Our Office
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Have questions about admission files, installment keys, or custom syllabi? Our advisory team is ready to assist you.
          </p>
        </div>
      </section>

      {/* 2. Contact Cards Grid */}
      <section className="py-12 bg-slate-50/55">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <MapPin className="h-5 w-5 text-orange-600" />,
                title: "Our Address",
                line1: "Al-Hafeez Heights, Floor 3, Office 12",
                line2: "Ghalib Rd, Gulberg III, Lahore, PK",
                bg: "bg-orange-100/70"
              },
              {
                icon: <Phone className="h-5 w-5 text-green-700" />,
                title: "Call Advisory",
                line1: "+92 300 1234567",
                line2: "+92 42 35789123 (Landline)",
                bg: "bg-green-100"
              },
              {
                icon: <Mail className="h-5 w-5 text-orange-600" />,
                title: "Official Email",
                line1: "info@prolinkacademy.com",
                line2: "admissions@prolinkacademy.com",
                bg: "bg-orange-100/70"
              },
              {
                icon: <Clock className="h-5 w-5 text-green-700" />,
                title: "Office Hours",
                line1: "Mon - Sat: 10:00 AM - 08:00 PM",
                line2: "Sunday: Closed (LMS Online)",
                bg: "bg-green-100"
              }
            ].map((card, idx) => (
              <div key={idx} className="bg-white border border-slate-200/70 p-6 rounded-2xl flex space-x-4 items-start shadow-sm">
                <div className={`p-3 rounded-xl ${card.bg} shrink-0`}>
                  {card.icon}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-800">{card.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{card.line1}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{card.line2}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Form & Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm space-y-6">
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-xl text-slate-900">Send Us a Direct Message</h3>
                <p className="text-xs text-slate-500">
                  Fill out this form and we will assign a dedicated academic coordinator to call you within 24 business hours.
                </p>
              </div>

              {submitSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-emerald-800 space-y-3 animate-fadeIn">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    <h4 className="font-bold text-xs sm:text-sm">Message Sent Successfully!</h4>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Thank you for reaching out to Prolink Academy. Our student services executive has queued your telephone request and will contact you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g., Bilal Ahmed"
                        className={`w-full bg-slate-50 border ${errors.name ? "border-rose-400" : "border-slate-200"} focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all`}
                      />
                      {errors.name && <p className="text-[10px] text-rose-500 flex items-center space-x-1"><AlertCircle className="h-3 w-3" /> <span>{errors.name}</span></p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g., name@domain.com"
                        className={`w-full bg-slate-50 border ${errors.email ? "border-rose-400" : "border-slate-200"} focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all`}
                      />
                      {errors.email && <p className="text-[10px] text-rose-500 flex items-center space-x-1"><AlertCircle className="h-3 w-3" /> <span>{errors.email}</span></p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Phone Number</label>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g., +92 300 1234567"
                        className={`w-full bg-slate-50 border ${errors.phone ? "border-rose-400" : "border-slate-200"} focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all`}
                      />
                      {errors.phone && <p className="text-[10px] text-rose-500 flex items-center space-x-1"><AlertCircle className="h-3 w-3" /> <span>{errors.phone}</span></p>}
                    </div>

                    {/* Subject */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g., Full Stack course details"
                        className={`w-full bg-slate-50 border ${errors.subject ? "border-rose-400" : "border-slate-200"} focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all`}
                      />
                      {errors.subject && <p className="text-[10px] text-rose-500 flex items-center space-x-1"><AlertCircle className="h-3 w-3" /> <span>{errors.subject}</span></p>}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Message Details</label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please let us know your requirements or class shift preference (morning, evening, weekend)..."
                      className={`w-full bg-slate-50 border ${errors.message ? "border-rose-400" : "border-slate-200"} focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all resize-none`}
                    ></textarea>
                    {errors.message && <p className="text-[10px] text-rose-500 flex items-center space-x-1"><AlertCircle className="h-3 w-3" /> <span>{errors.message}</span></p>}
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white font-semibold py-3.5 rounded-xl text-xs transition-colors flex items-center justify-center space-x-2 shadow-lg shadow-orange-500/10 active:scale-95 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending message...</span>
                      </div>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Consultation Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Map representation */}
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-xl text-slate-900">Campus Location</h3>
                <p className="text-xs text-slate-500">
                  Visit us directly for a free live counseling session and view our dual-screen IT computer labs.
                </p>
              </div>

              {/* Map Board */}
              <div className="bg-slate-100 rounded-3xl border border-slate-200 overflow-hidden relative shadow-sm h-96 flex flex-col justify-end p-6">
                {/* Simulated Grid / Map Image Backdrop */}
                <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:24px_24px] bg-slate-50"></div>
                
                {/* Visual Landmarks */}
                <div className="absolute top-1/4 left-1/3 bg-slate-200 rounded-xl px-3 py-1 text-[10px] text-slate-600 border border-slate-300">
                  📍 Gulberg Galleria
                </div>
                <div className="absolute top-1/2 left-1/2 bg-slate-200 rounded-xl px-3 py-1 text-[10px] text-slate-600 border border-slate-300">
                  📍 Liberty Roundabout
                </div>
                <div className="absolute bottom-1/3 left-1/4 bg-slate-200 rounded-xl px-3 py-1 text-[10px] text-slate-600 border border-slate-300">
                  📍 Ghalib Road
                </div>

                {/* Main pin for Prolink Academy */}
                <div className="absolute top-2/5 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center space-y-1 z-10 animate-bounce">
                  <div className="bg-orange-600 text-white p-2.5 rounded-full shadow-lg border-2 border-white">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="bg-slate-900/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg border border-slate-700 whitespace-nowrap shadow-md">
                    Prolink Academy (Office 12, Floor 3)
                  </div>
                </div>

                {/* Satellite toggles */}
                <div className="absolute top-4 right-4 bg-white/90 border border-slate-200 rounded-lg p-1 flex space-x-1 shadow-sm">
                  <button className="bg-orange-50 text-orange-600 text-[10px] font-bold px-2 py-1 rounded">Map View</button>
                  <button className="text-slate-500 hover:text-slate-800 text-[10px] px-2 py-1 rounded">Satellite</button>
                </div>

                {/* Map Footer card */}
                <div className="relative z-10 bg-white/95 backdrop-blur-sm border border-slate-200/80 p-4 rounded-2xl shadow-md space-y-1 text-slate-800">
                  <p className="font-bold text-xs">Admissions Advisory Office</p>
                  <p className="text-[10px] text-slate-500">Al-Hafeez Heights, Ghalib Road, Gulberg III, Lahore.</p>
                  <div className="flex items-center space-x-2 text-[10px] text-orange-600 font-bold pt-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Open Now: closes 08:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Recruitment card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex items-start space-x-3 text-slate-600">
                <Info className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-xs text-slate-800">Are you a recruiter?</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">We regularly coordinate hiring drives. Email <span className="text-orange-600 font-semibold">placement@prolinkacademy.com</span> with your organization specs.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Large bottom CTA */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-orange-950/20 text-white text-center relative overflow-hidden border-t border-slate-900">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-1 bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-xs font-bold uppercase">
            <Sparkles className="h-3.5 w-3.5 text-orange-400 shrink-0 animate-pulse" />
            <span>Enroll Today</span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-white">
            Admissions For Next Batch Are Now Live
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Due to dual-screen desk limits, we admit strictly 15 students per active lab batch. Secure your seat online or visit our office before seats close!
          </p>
        </div>
      </section>
    </div>
  );
}

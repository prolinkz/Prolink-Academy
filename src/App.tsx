import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, ArrowRight, ArrowUp, Sparkles, AlertCircle } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import AIAssistance from "./components/AIAssistance";
import { CATEGORIES } from "./types";

export default function App() {
  const [currentTab, setCurrentTab] = useState("home");
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [selectedCourseTitle, setSelectedCourseTitle] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Enroll Form States
  const [enrollForm, setEnrollForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    shift: "Evening (04:00 PM - 06:00 PM)",
    terms: false
  });
  const [enrollErrors, setEnrollErrors] = useState<Record<string, string>>({});
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [enrollSuccess, setEnrollSuccess] = useState(false);

  // Toggle Scroll To Top Button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenEnrollModal = (courseTitle?: string) => {
    if (courseTitle) {
      setSelectedCourseTitle(courseTitle);
      setEnrollForm((prev) => ({ ...prev, course: courseTitle }));
    } else {
      setSelectedCourseTitle("");
      setEnrollForm((prev) => ({ ...prev, course: "Full Stack JavaScript Developer" }));
    }
    setEnrollErrors({});
    setEnrollSuccess(false);
    setShowEnrollModal(true);
  };

  const handleEnrollChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setEnrollForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setEnrollForm((prev) => ({ ...prev, [name]: value }));
    }
    if (enrollErrors[name]) {
      setEnrollErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!enrollForm.name.trim()) errors.name = "Full name is required.";
    if (!enrollForm.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(enrollForm.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!enrollForm.phone.trim()) {
      errors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(enrollForm.phone)) {
      errors.phone = "Please enter a valid phone number (e.g., +92 300 1234567).";
    }
    if (!enrollForm.course) errors.course = "Please select a course program.";
    if (!enrollForm.terms) errors.terms = "You must accept our standard batch policies.";

    if (Object.keys(errors).length > 0) {
      setEnrollErrors(errors);
      return;
    }

    setIsEnrolling(true);

    // Simulate database pre-registration write
    setTimeout(() => {
      setIsEnrolling(false);
      setEnrollSuccess(true);
      setEnrollForm({
        name: "",
        email: "",
        phone: "",
        course: "",
        shift: "Evening (04:00 PM - 06:00 PM)",
        terms: false
      });
    }, 1500);
  };

  // Render current active tab / screen
  const renderContent = () => {
    switch (currentTab) {
      case "home":
        return <Home setCurrentTab={setCurrentTab} onOpenEnrollModal={handleOpenEnrollModal} />;
      case "about":
        return <About />;
      case "contact":
        return <Contact />;
      case "ai":
        return <AIAssistance />;
      default:
        return <Home setCurrentTab={setCurrentTab} onOpenEnrollModal={handleOpenEnrollModal} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1F2937] flex flex-col justify-between font-sans selection:bg-orange-600 selection:text-white">
      {/* Dynamic Font Awesome Inclusion directly in template */}
      <link 
        rel="stylesheet" 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
        integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" 
        crossOrigin="anonymous" 
        referrerPolicy="no-referrer" 
      />

      {/* Header Sticky component */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        onOpenEnrollModal={() => handleOpenEnrollModal()} 
      />

      {/* Main Body Content with smooth fade animations */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* Scroll to Top Floating Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top"
            onClick={handleScrollTop}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 bg-orange-600 hover:bg-orange-700 text-white p-3.5 rounded-2xl shadow-xl shadow-orange-500/25 transition-all z-40 active:scale-95 cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Dynamic Pre-Registration Enroll Modal */}
      <AnimatePresence>
        {showEnrollModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
            {/* Backdrop filter overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEnrollModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              className="relative bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 max-w-lg w-full overflow-hidden z-10 p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowEnrollModal(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-800 p-1.5 rounded-xl transition-all cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {enrollSuccess ? (
                <div className="text-center space-y-5 py-6 animate-fadeIn">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-sans font-black text-2xl text-slate-900">Pre-Registration Queued!</h3>
                    <p className="text-xs text-slate-500">
                      Welcome to Prolink Academy! Your seat has been provisionally reserved in our batch directory.
                    </p>
                  </div>

                  {/* Summary receipt info */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-1.5 text-slate-700">
                    <p><span className="font-bold text-slate-500">Course Selected:</span> {selectedCourseTitle || "Full Stack JavaScript Developer"}</p>
                    <p><span className="font-bold text-slate-500">Class Shift:</span> {enrollForm.shift}</p>
                    <p><span className="font-bold text-slate-500">Validation Code:</span> <span className="font-mono text-orange-600 font-bold">PLA-REG-{Math.floor(Math.random() * 90000) + 10000}</span></p>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed max-w-sm mx-auto">
                    🚀 **Next Step:** To secure your seat permanently, please visit our admissions office in Al-Hafeez Heights Gulberg III within 3 days or reply to the email confirmation our counselors sent.
                  </p>

                  <button
                    onClick={() => setShowEnrollModal(false)}
                    className="bg-orange-600 hover:bg-orange-700 text-white font-semibold w-full py-3.5 rounded-2xl text-xs transition-colors shadow-lg active:scale-95 cursor-pointer"
                  >
                    Done & Return to Site
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center space-x-1 bg-orange-100 text-orange-800 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full">
                      <Sparkles className="h-3 w-3 text-amber-500 shrink-0" />
                      <span>Seat Booking Live</span>
                    </div>
                    <h3 className="font-sans font-black text-2xl text-slate-900">Enroll in Course</h3>
                    <p className="text-xs text-slate-500">
                      Admit limits: Strictly 15 dual-screen workstations per active lab batch.
                    </p>
                  </div>

                  <form onSubmit={handleEnrollSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={enrollForm.name}
                          onChange={handleEnrollChange}
                          placeholder="e.g., Bilal Ahmed"
                          className={`w-full bg-slate-50 border ${enrollErrors.name ? "border-rose-400" : "border-slate-200"} focus:border-orange-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all`}
                        />
                        {enrollErrors.name && <p className="text-[10px] text-rose-500 flex items-center space-x-1"><AlertCircle className="h-3 w-3" /> <span>{enrollErrors.name}</span></p>}
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Mobile Number</label>
                        <input
                          type="text"
                          name="phone"
                          value={enrollForm.phone}
                          onChange={handleEnrollChange}
                          placeholder="e.g., +92 300 1234567"
                          className={`w-full bg-slate-50 border ${enrollErrors.phone ? "border-rose-400" : "border-slate-200"} focus:border-orange-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all`}
                        />
                        {enrollErrors.phone && <p className="text-[10px] text-rose-500 flex items-center space-x-1"><AlertCircle className="h-3 w-3" /> <span>{enrollErrors.phone}</span></p>}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={enrollForm.email}
                        onChange={handleEnrollChange}
                        placeholder="e.g., name@domain.com"
                        className={`w-full bg-slate-50 border ${enrollErrors.email ? "border-rose-400" : "border-slate-200"} focus:border-orange-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all`}
                      />
                      {enrollErrors.email && <p className="text-[10px] text-rose-500 flex items-center space-x-1"><AlertCircle className="h-3 w-3" /> <span>{enrollErrors.email}</span></p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Course Select */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Selected Course</label>
                        <select
                          name="course"
                          value={enrollForm.course}
                          onChange={handleEnrollChange}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl px-4 py-3 text-xs focus:outline-none cursor-pointer text-slate-800"
                        >
                          <option value="Full Stack JavaScript Developer">Full Stack JS (16 Wks)</option>
                          <option value="Applied AI & Prompt Engineering Masterclass">Applied AI & Prompts (12 Wks)</option>
                          <option value="Python Programming & Data Structures">Python & DSA (10 Wks)</option>
                          <option value="UI/UX & Modern Graphic Design">UI/UX Figma Design (8 Wks)</option>
                          <option value="Digital Marketing & SEO Mastery">SEO & digital marketing (8 Wks)</option>
                          <option value="WordPress Web Design & Freelancing">WordPress & Freelance (6 Wks)</option>
                          <option value="Fiverr & Upwork Freelancing Success">Freelance Gigs (4 Wks)</option>
                          <option value="Advanced Office Automation & Admin Skills">Office automation (6 Wks)</option>
                        </select>
                      </div>

                      {/* Shift Select */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Preferred Shift</label>
                        <select
                          name="shift"
                          value={enrollForm.shift}
                          onChange={handleEnrollChange}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl px-4 py-3 text-xs focus:outline-none cursor-pointer text-slate-800"
                        >
                          <option value="Evening (04:00 PM - 06:00 PM)">Evening (04:00 - 06:00)</option>
                          <option value="Night (06:00 PM - 08:00 PM)">Night (06:00 - 08:00)</option>
                          <option value="Weekend Sat/Sun (11:00 AM - 01:00 PM)">Weekend Sat/Sun</option>
                        </select>
                      </div>
                    </div>

                    {/* Terms */}
                    <div className="space-y-1 pt-1">
                      <label className="flex items-start space-x-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          name="terms"
                          checked={enrollForm.terms}
                          onChange={handleEnrollChange}
                          className="mt-0.5 rounded border-slate-300 text-orange-600 focus:ring-orange-500 h-4 w-4"
                        />
                        <span className="text-[10px] text-slate-500 leading-relaxed">
                          I acknowledge that seat bookings are dynamic and I must verify my documents with Prolink admissions coordinates to finalize.
                        </span>
                      </label>
                      {enrollErrors.terms && <p className="text-[10px] text-rose-500 flex items-center space-x-1"><AlertCircle className="h-3 w-3" /> <span>{enrollErrors.terms}</span></p>}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isEnrolling}
                      className="bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white font-semibold w-full py-3.5 rounded-2xl text-xs transition-colors flex items-center justify-center space-x-2 shadow-xl shadow-orange-500/10 mt-2 active:scale-95 cursor-pointer"
                    >
                      {isEnrolling ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Reserving workstation...</span>
                        </div>
                      ) : (
                        <>
                          <span>Submit Provisional Booking</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

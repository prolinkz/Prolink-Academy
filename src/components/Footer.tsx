import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import Logo from "./Logo";

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Simulate API call
    setIsSubscribed(true);
    setEmail("");
  };

  const handleLinkClick = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Info & Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => handleLinkClick("home")}>
              <Logo showText={true} size={42} className="text-white" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering students, professionals, and business owners in Pakistan and globally with high-impact, career-advancing software, design, marketing, and artificial intelligence programs.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              {["facebook", "twitter", "linkedin", "youtube", "instagram"].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-orange-500 hover:bg-orange-600 hover:text-white flex items-center justify-center transition-all duration-250 text-slate-400"
                >
                  <i className={`fab fa-${social} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-sans font-bold text-base text-white tracking-tight mb-5 border-b border-slate-900 pb-2">
              Quick Navigation
            </h3>
            <ul className="space-y-3 text-xs">
              <li>
                <button onClick={() => handleLinkClick("home")} className="hover:text-orange-400 transition-colors flex items-center space-x-1.5">
                  <span>Home Page</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("about")} className="hover:text-orange-400 transition-colors flex items-center space-x-1.5">
                  <span>About Academy</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("contact")} className="hover:text-orange-400 transition-colors flex items-center space-x-1.5">
                  <span>Contact & Support</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("ai")} className="hover:text-green-400 text-green-400 font-medium transition-colors flex items-center space-x-1.5">
                  <span>AI Learning Assistant</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-base text-white tracking-tight mb-5 border-b border-slate-900 pb-2">
              Contact Academy
            </h3>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start space-x-2.5">
                <MapPin className="h-4.5 w-4.5 text-orange-500 shrink-0 mt-0.5" />
                <span>Office 12, Floor 3, Al-Hafeez Heights, Ghalib Rd, Gulberg III, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="h-4.5 w-4.5 text-orange-500 shrink-0" />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="h-4.5 w-4.5 text-orange-500 shrink-0" />
                <span>info@prolinkacademy.com</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <Clock className="h-4.5 w-4.5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-300">Office Hours:</p>
                  <p className="text-[10px]">Mon - Sat: 10:00 AM - 08:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="font-sans font-bold text-base text-white tracking-tight mb-5 border-b border-slate-900 pb-2">
              Newsletter
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Subscribe to get notified about upcoming course batches, industry seminars, and free learning materials.
            </p>
            {isSubscribed ? (
              <div className="bg-emerald-950/40 border border-emerald-800 p-4 rounded-2xl flex items-start space-x-2.5 text-emerald-400 animate-fadeIn">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <div>
                  <p className="font-semibold text-xs">Successfully Subscribed!</p>
                  <p className="text-[10px] text-slate-400 mt-1">Check your inbox for your free onboarding syllabus.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all"
                  />
                </div>
                {error && <p className="text-xs text-rose-400">{error}</p>}
                <button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-2 active:scale-95"
                >
                  <span>Subscribe Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 space-y-4 sm:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} Prolink Academy. All rights reserved.
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

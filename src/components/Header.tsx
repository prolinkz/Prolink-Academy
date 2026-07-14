import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import Logo from "./Logo";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenEnrollModal: () => void;
}

export default function Header({ currentTab, setCurrentTab, onOpenEnrollModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
    { id: "ai", label: "AI Assistance", badge: "New" }
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/55 py-2.5"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            id="logo-container"
            onClick={() => handleNavClick("home")}
            className="cursor-pointer group flex items-center"
          >
            <Logo showText={true} size={44} />
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 relative flex items-center space-x-1 ${
                  currentTab === item.id
                    ? "text-orange-600 bg-orange-50/70"
                    : "text-slate-600 hover:text-orange-600 hover:bg-slate-50"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="flex items-center space-x-0.5 bg-green-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase animate-pulse">
                    <Sparkles className="h-2 w-2" />
                    <span>{item.badge}</span>
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center">
            <button
              id="enroll-now-btn"
              onClick={onOpenEnrollModal}
              className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 transition-all flex items-center space-x-2 group active:scale-95"
            >
              <span>Enroll Now</span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-slate-600 hover:text-orange-600 p-1.5 rounded-lg focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Navigation */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl py-4 px-4 space-y-2 animate-fadeIn"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between transition-colors ${
                currentTab === item.id
                  ? "text-orange-600 bg-orange-50 font-bold"
                  : "text-slate-700 hover:text-orange-600 hover:bg-slate-50"
              }`}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100 px-4">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenEnrollModal();
              }}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl text-center text-sm font-semibold shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Enroll Now</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

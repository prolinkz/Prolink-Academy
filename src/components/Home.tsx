import React, { useState, useEffect, useRef } from "react";
import { 
  Laptop, 
  GraduationCap, 
  Award, 
  Users, 
  Search, 
  Calendar, 
  ChevronRight, 
  ChevronDown, 
  Star, 
  Code, 
  Database, 
  FileCheck, 
  Compass, 
  BookOpen, 
  Zap, 
  ExternalLink,
  Flame,
  ArrowRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Video,
  PlayCircle,
  Clock,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { COURSES, CATEGORIES, TESTIMONIALS, Course } from "../types";

interface HomeProps {
  setCurrentTab: (tab: string) => void;
  onOpenEnrollModal: (courseTitle?: string) => void;
}

export default function Home({ setCurrentTab, onOpenEnrollModal }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Statistics counters
  const [studentsCount, setStudentsCount] = useState(0);
  const [coursesCount, setCoursesCount] = useState(0);
  const [successRate, setSuccessRate] = useState(0);
  const [partnersCount, setPartnersCount] = useState(0);

  // Video playlist setup
  const videoClips = [
    {
      id: "campus-tour",
      title: "Prolink Academy Campus & Labs Tour",
      desc: "Get an inside look at our state-of-the-art dual-monitor coding labs, study spaces, and active mentoring hubs in Lahore.",
      url: "https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-34323-large.mp4"
    },
    {
      id: "lms-demo",
      title: "Custom Interactive LMS Portal Walkthrough",
      desc: "Learn about our student dashboard, HD recorded video repository, code evaluation widgets, and AI mentoring chat.",
      url: "https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-computer-34287-large.mp4"
    },
    {
      id: "student-collab",
      title: "Graphic Design & Digital Marketing Sprints",
      desc: "Watch our graphics and marketing cohorts brainstorming visual concepts, setting up meta funnels, and launching ads live.",
      url: "https://assets.mixkit.co/videos/preview/mixkit-women-studying-together-with-a-tablet-41617-large.mp4"
    }
  ];

  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeStr, setCurrentTimeStr] = useState("0:00");
  const [durationStr, setDurationStr] = useState("0:00");

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    // Stat counters increment
    const duration = 1500;
    const interval = 25;
    const steps = duration / interval;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      if (step >= steps) {
        setStudentsCount(15200);
        setCoursesCount(48);
        setSuccessRate(95);
        setPartnersCount(120);
        clearInterval(timer);
      } else {
        const progressVal = step / steps;
        setStudentsCount(Math.round(progressVal * 15200));
        setCoursesCount(Math.round(progressVal * 48));
        setSuccessRate(Math.round(progressVal * 95));
        setPartnersCount(Math.round(progressVal * 120));
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Sync video play/pause states
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => setIsPlaying(false));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, activeVideoIdx]);

  const handleVideoSelect = (idx: number) => {
    setActiveVideoIdx(idx);
    setIsPlaying(true);
    setProgress(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration || 1;
      setProgress((current / total) * 100);

      // Format current time
      const curMin = Math.floor(current / 60);
      const curSec = Math.floor(current % 60).toString().padStart(2, "0");
      setCurrentTimeStr(`${curMin}:${curSec}`);

      // Format total duration
      const durMin = Math.floor(total / 60);
      const durSec = Math.floor(total % 60).toString().padStart(2, "0");
      setDurationStr(`${durMin}:${durSec}`);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (videoRef.current) {
      const total = videoRef.current.duration || 1;
      videoRef.current.currentTime = (value / 100) * total;
      setProgress(value);
    }
  };

  const handleMaximize = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  // Filter courses
  const filteredCourses = COURSES.filter((course) => {
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.mentor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const faqs = [
    {
      q: "Are the classes conducted online or physically?",
      a: "Prolink Academy offers a flexible hybrid model! We host premium, high-tech physical classes at our Lahore campus, equipped with dual-screen workstations. Simultaneously, we live-stream and upload class recordings with absolute HD clarity to our custom LMS portal for remote students."
    },
    {
      q: "Do you provide graduation certificates and internship assistance?",
      a: "Yes! Every single student receives a verified, industry-recognized Prolink Academy Certificate of Completion. We partner with over 120+ software houses, marketing agencies, and visual studios to host exclusive on-campus recruitment drives and offer internship positions to our top-performing graduates."
    },
    {
      q: "Is there any age or educational restriction to join courses?",
      a: "None! Our programs are structured with a clean learning curve starting from elementary fundamentals up to highly advanced industry standards. We have successfully trained metric/intermediate students, university graduates, corporate managers, and housewives."
    },
    {
      q: "How does the AI Learning Assistant work?",
      a: "Our AI Learning Assistant (available on the top navigation bar) is a futuristic personalized tutor integrated with Google's Gemini API. It is pre-programmed with Prolink's syllabus standards. Students can chat in real-time to solve complex math or coding problems, evaluate CVs, generate study schedules, or ask for guidance."
    },
    {
      q: "Can I pay my course fees in easy monthly installments?",
      a: "Absolutely. We strongly believe high-quality professional training should be accessible to everyone. Depending on the course duration, we offer modular installment options of 2, 3, or 4 partial payments."
    }
  ];

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
      title: "Interactive Development Lab",
      desc: "Our dual-monitor labs let students code side-by-side with lead mentors."
    },
    {
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=80",
      title: "Weekly Career Seminars",
      desc: "Guest lectures from prominent software engineers and agency owners."
    },
    {
      src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&auto=format&fit=crop&q=80",
      title: "Graduation & Placement Ceremony",
      desc: "Celebrating our top performers and distributing certificates."
    },
    {
      src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&auto=format&fit=crop&q=80",
      title: "Hands-on Workshop Sessions",
      desc: "Collaborative design, programming, and marketing sprints."
    }
  ];

  const upcomingCourses = [
    {
      title: "Mastering Large Language Models (LLMs) & LangChain",
      date: "Aug 15, 2026",
      mentor: "Dr. Kamran Ahmed",
      badge: "Trending"
    },
    {
      title: "Cloud Native Devops with Kubernetes & Terraform",
      date: "Sep 01, 2026",
      mentor: "Engr. Farhan Qureshi",
      badge: "High-Value"
    },
    {
      title: "Next-Gen Cyber Security & Penetration Testing",
      date: "Sep 10, 2026",
      mentor: "Guest Industry Expert",
      badge: "Advanced"
    }
  ];

  return (
    <div className="pt-20">
      {/* 1. Hero Banner */}
      <section id="hero-banner" className="relative bg-gradient-to-br from-orange-50/50 via-slate-50 to-green-50/30 py-20 lg:py-32 overflow-hidden border-b border-slate-100">
        {/* Abstract background blobs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-green-400/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="space-y-6 text-center lg:text-left animate-fadeIn">
              <div className="inline-flex items-center space-x-2 bg-orange-100/70 text-orange-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide">
                <Flame className="h-4 w-4 text-orange-600 animate-pulse shrink-0" />
                <span>Lahore's Premier IT & AI Training Academy</span>
              </div>

              <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight">
                Empower Your <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">Future Career</span> With Digital Skills
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Join thousands of students building real-world software, design projects, search marketing, and AI agent platforms. Mentored by seasoned industry developers with 100% on-campus and remote LMS options.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-md mx-auto lg:mx-0 pt-2">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search className="h-4.5 w-4.5 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="What skills do you want to learn today?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-slate-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 rounded-2xl pl-11 pr-32 py-3.5 text-slate-800 text-xs sm:text-sm focus:outline-none transition-all shadow-sm"
                />
                <button
                  onClick={() => {
                    const el = document.getElementById("courses-section");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="absolute right-1.5 top-1.5 bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors shadow-md"
                >
                  Search
                </button>
              </div>

              {/* Call-to-actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={() => {
                    const el = document.getElementById("courses-section");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white px-8 py-3.5 rounded-2xl text-sm font-bold shadow-xl shadow-orange-500/25 transition-all flex items-center justify-center space-x-2 active:scale-95"
                >
                  <span>Explore Courses</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setCurrentTab("ai")}
                  className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-3.5 rounded-2xl text-sm font-bold transition-all flex items-center justify-center space-x-2 shadow-sm"
                >
                  <Compass className="h-4 w-4 text-green-500 animate-spin" />
                  <span>Try AI Student Advisor</span>
                </button>
              </div>
            </div>

            {/* Hero Right Banner Illustration */}
            <div className="relative lg:ml-6 flex justify-center animate-fadeIn">
              <div className="w-full max-w-lg relative">
                {/* Visual Glow Backdrop */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-orange-200 rounded-full filter blur-[100px] opacity-30"></div>
                
                {/* Main Mockup Vector Board */}
                <div className="relative bg-white rounded-[2.5rem] shadow-2xl p-6 border border-slate-100 flex flex-col space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2.5 h-2.5 bg-rose-400 rounded-full"></div>
                      <div className="w-2.5 h-2.5 bg-amber-400 rounded-full"></div>
                      <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full"></div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">interactive_terminal_lms.ts</span>
                  </div>

                  {/* Dashboard Mock Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-orange-50/60 rounded-2xl p-4 border border-orange-100/50 flex flex-col justify-between h-28">
                      <div className="bg-orange-500 text-white p-2 rounded-xl w-9 h-9 flex items-center justify-center shadow-md">
                        <Code className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400">Programming</span>
                        <span className="block font-bold text-xs sm:text-sm text-slate-800">Learn Coding</span>
                      </div>
                    </div>

                    <div className="bg-green-50/60 rounded-2xl p-4 border border-green-100/50 flex flex-col justify-between h-28">
                      <div className="bg-green-500 text-white p-2 rounded-xl w-9 h-9 flex items-center justify-center shadow-md">
                        <Database className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400">AI Masterclass</span>
                        <span className="block font-bold text-xs sm:text-sm text-slate-800">Prompting & LLMs</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom banner block */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-100 p-2 rounded-xl">
                        <BookOpen className="h-4.5 w-4.5 text-green-700" />
                      </div>
                      <div>
                        <p className="font-bold text-[11px] text-slate-800">Active Lab Lab_24_Python</p>
                        <p className="text-[9px] text-slate-400">Next Class: Mon at 4:00 PM</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                      Join Lab
                    </span>
                  </div>

                  {/* Rating Bubble Floating */}
                  <div className="absolute -bottom-4 -right-4 bg-white shadow-xl rounded-2xl p-3 border border-slate-100 flex items-center space-x-2">
                    <div className="bg-amber-100 p-1.5 rounded-xl">
                      <Star className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />
                    </div>
                    <div>
                      <p className="font-bold text-xs text-slate-800">4.9 Star Rating</p>
                      <p className="text-[9px] text-slate-400">Based on 2,500+ Reviews</p>
                    </div>
                  </div>

                  {/* Students Bubble Floating */}
                  <div className="absolute -top-4 -left-4 bg-slate-900 shadow-xl rounded-2xl p-3 border border-slate-800 flex items-center space-x-2">
                    <div className="bg-orange-600 p-1.5 rounded-xl text-white">
                      <Users className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="font-bold text-xs text-white">15,000+ Students</p>
                      <p className="text-[9px] text-slate-400">Certified Success</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Feature Cards */}
      <section id="features" className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-xs font-bold text-orange-600 uppercase tracking-widest">Our Professional Standard</h2>
            <p className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 mt-2">
              Unmatched Learning Experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Laptop className="h-5.5 w-5.5 text-orange-600" />,
                title: "Advanced Tech Labs",
                desc: "Equipped with specialized high-speed computers, dual screens, and fully authorized design & dev software suites.",
                bg: "bg-orange-50"
              },
              {
                icon: <Users className="h-5.5 w-5.5 text-green-600" />,
                title: "Veteran IT Mentors",
                desc: "Classes are directed exclusively by professional developers, design agencies founders, and active full-stack veterans.",
                bg: "bg-green-50"
              },
              {
                icon: <Award className="h-5.5 w-5.5 text-emerald-600" />,
                title: "Certified Credentials",
                desc: "Earn authorized certificates upon project evaluation. Your credentials can be linked directly to your CV & LinkedIn.",
                bg: "bg-emerald-50"
              },
              {
                icon: <FileCheck className="h-5.5 w-5.5 text-orange-600" />,
                title: "100% Internship Focus",
                desc: "Top grads get guaranteed interviews with local and international software agencies. Work on live industrial projects.",
                bg: "bg-amber-50"
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200/60 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`p-3 rounded-2xl ${feature.bg} w-fit mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="font-sans font-bold text-base text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION: Video Clips & LMS Showreel Player */}
      <section id="experience-showreel" className="py-20 bg-slate-950 text-white relative overflow-hidden">
        {/* Abstract lights */}
        <div className="absolute top-1/4 -left-30 w-72 h-72 bg-orange-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-30 w-72 h-72 bg-green-600/10 rounded-full blur-[120px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center space-x-1.5 bg-green-500/10 border border-green-500/20 text-green-400 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
              <Video className="h-3 w-3" />
              <span>Campus & LMS Showreel</span>
            </div>
            <h2 className="font-sans font-extrabold text-2xl sm:text-4xl tracking-tight text-white">
              Experience Prolink in Action
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Watch our high-fidelity video clips demonstrating physical lab setups, digital learning lectures, and software projects.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Premium Custom Video Player (Span 8) */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div className="relative bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl flex-1 flex flex-col justify-center">
                {/* Embedded HTML5 Video with Custom React State Controls */}
                <video
                  ref={videoRef}
                  src={videoClips[activeVideoIdx].url}
                  className="w-full aspect-video object-cover"
                  onTimeUpdate={handleTimeUpdate}
                  onClick={togglePlay}
                  playsInline
                />

                {/* Big Play Overlay if Paused */}
                {!isPlaying && (
                  <button
                    onClick={togglePlay}
                    className="absolute inset-0 m-auto w-16 h-16 bg-orange-600 hover:bg-orange-500 hover:scale-110 text-white rounded-full flex items-center justify-center shadow-lg transition-all z-20"
                  >
                    <Play className="h-7 w-7 fill-white translate-x-0.5" />
                  </button>
                )}

                {/* Custom Stylized Control Dashboard */}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-slate-950/90 via-slate-950/70 to-transparent p-4 pt-10 flex flex-col space-y-3 z-10">
                  {/* Seek Bar Slider */}
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={progress}
                      onChange={handleSeek}
                      className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Play/Pause & Time */}
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={togglePlay}
                        className="text-white hover:text-orange-500 transition-colors focus:outline-none"
                      >
                        {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 fill-white" />}
                      </button>

                      <div className="text-[11px] font-mono text-slate-300">
                        <span>{currentTimeStr}</span>
                        <span className="mx-1 text-slate-500">/</span>
                        <span>{durationStr}</span>
                      </div>
                    </div>

                    {/* Mute, Maximize, and Clip Badge */}
                    <div className="flex items-center space-x-4">
                      <span className="hidden sm:inline-block text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                        Clip {activeVideoIdx + 1} of 3
                      </span>

                      <button
                        onClick={toggleMute}
                        className="text-white hover:text-orange-500 transition-colors focus:outline-none"
                      >
                        {isMuted ? <VolumeX className="h-5 w-5 text-rose-400" /> : <Volume2 className="h-5 w-5" />}
                      </button>

                      <button
                        onClick={handleMaximize}
                        className="text-white hover:text-orange-500 transition-colors focus:outline-none"
                      >
                        <Maximize className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Title of Active Clip */}
              <div className="mt-4 bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
                <span className="text-[9px] font-bold text-orange-500 uppercase tracking-widest block mb-1">
                  Active Clip Playing
                </span>
                <h3 className="font-sans font-bold text-sm text-white">{videoClips[activeVideoIdx].title}</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                  {videoClips[activeVideoIdx].desc}
                </p>
              </div>
            </div>

            {/* Right Column: Playlist selector (Span 4) */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 flex-1">
                <h3 className="font-sans font-bold text-sm text-slate-200 border-b border-slate-800 pb-2">
                  Select Video Clip
                </h3>

                <div className="space-y-3.5">
                  {videoClips.map((clip, index) => {
                    const isSelected = activeVideoIdx === index;
                    return (
                      <button
                        key={clip.id}
                        onClick={() => handleVideoSelect(index)}
                        className={`w-full text-left p-3.5 rounded-2xl transition-all border flex items-start space-x-3 group ${
                          isSelected
                            ? "bg-gradient-to-r from-orange-600/20 to-orange-500/10 border-orange-500"
                            : "bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/40"
                        }`}
                      >
                        <div className={`p-2 rounded-xl shrink-0 ${
                          isSelected ? "bg-orange-600 text-white" : "bg-slate-800 text-slate-400 group-hover:text-orange-500"
                        }`}>
                          <PlayCircle className="h-4.5 w-4.5" />
                        </div>
                        <div className="space-y-1">
                          <p className={`font-sans font-bold text-xs leading-tight ${
                            isSelected ? "text-orange-400" : "text-slate-300 group-hover:text-white"
                          }`}>
                            {clip.title}
                          </p>
                          <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">
                            {clip.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notice badge */}
              <div className="bg-orange-950/30 border border-orange-900/40 rounded-2xl p-4 text-center">
                <p className="text-[10px] text-orange-300 font-medium leading-relaxed">
                  💡 <strong>Want to use your custom footage?</strong> Simply drop your <code>.mp4</code> video files in the project workspace assets folder and update the path strings!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Popular Courses */}
      <section id="courses-section" className="py-20 bg-slate-50/70 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div className="text-center md:text-left space-y-2 mb-6 md:mb-0">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Our Professional Programs</span>
              <h2 className="font-sans font-bold text-3xl text-slate-900">Explore Popular Courses</h2>
              <p className="text-slate-500 text-sm max-w-md">
                Select your niche and gain absolute hands-on mastery in programming, marketing, design, or AI technologies.
              </p>
            </div>

            {/* Dynamic Search */}
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search matching course..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Categories Tab Selector */}
          <div className="flex space-x-1.5 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-200">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-orange-600 text-white shadow-md shadow-orange-500/10"
                    : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Courses Grid */}
          {filteredCourses.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center max-w-md mx-auto mt-8">
              <Compass className="h-12 w-12 text-slate-300 mx-auto mb-4 animate-bounce" />
              <h3 className="font-sans font-bold text-lg text-slate-800">No courses match</h3>
              <p className="text-slate-500 text-sm mt-1">We couldn't find any courses matching your search criteria. Try a different query or tab!</p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold px-4 py-2 rounded-xl mt-4 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  id={`course-card-${course.id}`}
                  className="bg-white rounded-[2rem] border border-slate-200/60 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                >
                  {/* Image & Badge */}
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                    <span className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
                      {course.category}
                    </span>
                    <span className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-xl shadow-sm flex items-center space-x-1">
                      <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400 shrink-0" />
                      <span>{course.rating.toFixed(1)}</span>
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      {/* Meta */}
                      <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-3.5 w-3.5 text-orange-500" />
                          <span>{course.duration}</span>
                        </span>
                        <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px]">
                          {course.level}
                        </span>
                      </div>

                      <h3 className="font-sans font-bold text-base text-slate-900 leading-snug group-hover:text-orange-600 transition-colors">
                        {course.title}
                      </h3>

                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>

                      {/* Mentor block */}
                      <div className="text-xs flex items-center space-x-2 text-slate-600 pt-1 border-t border-slate-100">
                        <span className="font-semibold text-slate-400">Mentor:</span>
                        <span className="font-semibold text-slate-800">{course.mentor}</span>
                      </div>

                      {/* Highlights */}
                      <ul className="grid grid-cols-2 gap-2 pt-2">
                        {course.highlights.map((hl, i) => (
                          <li key={i} className="text-[10px] text-slate-600 flex items-center space-x-1">
                            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0"></span>
                            <span className="truncate">{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer Row */}
                    <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-100">
                      <div>
                        <span className="block text-[9px] uppercase font-bold text-slate-400">Course Fee</span>
                        <span className="text-lg font-black text-orange-600">{course.price}</span>
                      </div>
                      <button
                        onClick={() => onOpenEnrollModal(course.title)}
                        className="bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center space-x-1.5 active:scale-95"
                      >
                        <span>Enroll Batch</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Why Choose Prolink Academy & Counters */}
      <section id="why-choose" className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Why Choose Left */}
            <div className="space-y-6">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Our Unrivaled Credentials</span>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">
                Why Thousands Choose Prolink Academy
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                At Prolink Academy, we don't just teach modules; we shape futures. Our courses are structured according to real workspace pipelines, teaching you the precise toolsets used by leading design, software development, and AI engineering corporations.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    title: "Advanced Dual-Screen Practical Labs",
                    desc: "Skip basic tutorials. Access dedicated setups and develop directly in custom labs with instant on-site mentor feedback."
                  },
                  {
                    title: "Authorized Global Certifications",
                    desc: "Graduate with credentials authorized directly by Prolink Academy, complete with online validation registries for recruiters."
                  },
                  {
                    title: "Continuous Lifetime LMS & Community Access",
                    desc: "Enjoy lifetime access to our proprietary student portal. Download regular updates, lesson plans, templates, and coding libraries."
                  }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="bg-orange-100 text-orange-600 p-1.5 rounded-lg shrink-0 mt-0.5">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-800">{item.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose Right: Counter Box & Design */}
            <div className="bg-slate-950 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl border border-slate-900">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-600/10 rounded-full blur-2xl"></div>
              
              <div className="relative z-10">
                <span className="text-[9px] font-bold text-orange-400 uppercase tracking-widest block mb-1">
                  Prolink Academy Status Tracker
                </span>
                <h3 className="font-sans font-bold text-lg mb-8 text-slate-100">
                  Our Impact in Numbers
                </h3>

                {/* Counters Grid */}
                <div className="grid grid-cols-2 gap-8">
                  <div className="border-l-4 border-orange-500 pl-4 space-y-1">
                    <span className="block text-3xl font-black text-white tracking-tight">
                      {studentsCount.toLocaleString()}+
                    </span>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Active Graduates</span>
                  </div>

                  <div className="border-l-4 border-green-500 pl-4 space-y-1">
                    <span className="block text-3xl font-black text-white tracking-tight">
                      {coursesCount}+
                    </span>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Professional Courses</span>
                  </div>

                  <div className="border-l-4 border-emerald-500 pl-4 space-y-1">
                    <span className="block text-3xl font-black text-white tracking-tight">
                      {successRate}%
                    </span>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Job Success Rate</span>
                  </div>

                  <div className="border-l-4 border-amber-500 pl-4 space-y-1">
                    <span className="block text-3xl font-black text-white tracking-tight">
                      {partnersCount}+
                    </span>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Hiring Partners</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mt-8 flex items-center justify-between text-xs text-slate-400">
                  <span>Authorized by Higher Technical Forums</span>
                  <ExternalLink className="h-4 w-4 text-slate-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Student Testimonials */}
      <section id="testimonials" className="py-20 bg-slate-50/70 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Real Student Success</span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 mt-2">
              What Our Graduates Say
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Read real stories from students who completely pivoted their careers and started earning high-paying global salaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-amber-500" : "text-slate-200"}`} />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed mb-6">
                    "{t.comment}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-slate-100">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-slate-800">{t.name}</h4>
                    <p className="text-[10px] text-slate-400">{t.role}</p>
                    <span className="inline-block text-[9px] font-bold bg-orange-50 text-orange-600 px-2 py-0.5 rounded mt-1">
                      {t.course}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Academy Gallery Bento Grid */}
      <section id="gallery" className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Life Inside Prolink</span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 mt-2">
              Academy Moments Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="group relative h-72 rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-end p-6"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
                <div className="relative z-10 text-white space-y-1">
                  <h4 className="font-bold text-xs sm:text-sm">{img.title}</h4>
                  <p className="text-[10px] text-slate-300 leading-snug">{img.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Upcoming Courses */}
      <section id="upcoming-courses" className="py-20 bg-slate-50/70 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-4">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Stay Ahead Of The Curve</span>
              <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 leading-tight">
                Upcoming Batches & Hot Subjects
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                We regularly release new advanced training tracks in artificial intelligence, cloud orchestrations, and cyber defenses. Secure your early registration key to avail up to 30% discount.
              </p>
              <button
                onClick={() => setCurrentTab("contact")}
                className="inline-flex items-center space-x-2 text-xs font-bold text-orange-600 hover:text-orange-700 transition-colors pt-2 group"
              >
                <span>Inquire About Early Enrollment</span>
                <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="lg:col-span-2 space-y-4">
              {upcomingCourses.map((uc, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-[9px] font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        {uc.badge}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">Batch Launching: {uc.date}</span>
                    </div>
                    <h4 className="font-sans font-bold text-sm sm:text-base text-slate-800">{uc.title}</h4>
                    <p className="text-xs text-slate-500">Directed by: {uc.mentor}</p>
                  </div>
                  <button
                    onClick={() => onOpenEnrollModal(uc.title)}
                    className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0 text-center"
                  >
                    Register Early
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Interactive FAQ Accordion */}
      <section id="faq" className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">General Inquiries</span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between font-bold text-xs sm:text-sm text-slate-800 focus:outline-none focus:bg-slate-100/50"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronDown className="h-4 w-4 text-orange-600 transform rotate-180 transition-transform shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500 transition-transform shrink-0 ml-4" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-6 pb-5 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-200/50">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Premium CTA Banner */}
      <section id="cta" className="py-16 bg-gradient-to-r from-orange-600 to-green-600 text-white relative overflow-hidden">
        {/* Decorative backdrop patterns */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-white leading-tight">
            Start Your Learning Journey Today
          </h2>
          <p className="text-white/90 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Join thousands of active students who are building successful careers, freelancing online, and mastering modern software stacks with Prolink Academy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onOpenEnrollModal()}
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-orange-600 px-8 py-3.5 rounded-2xl text-sm font-bold shadow-xl transition-all active:scale-95"
            >
              Enroll In Current Batch
            </button>
            <button
              onClick={() => setCurrentTab("contact")}
              className="w-full sm:w-auto bg-slate-900/40 hover:bg-slate-900 text-white border border-white/20 px-8 py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
            >
              Contact Advisory Office
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

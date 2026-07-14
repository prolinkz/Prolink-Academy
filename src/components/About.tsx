import React from "react";
import { GraduationCap, Heart, Rocket, Target, ShieldCheck, Milestone, Sparkles } from "lucide-react";
import { TEAM_MEMBERS, TIMELINE } from "../types";

export default function About() {
  const values = [
    {
      icon: <Target className="h-5.5 w-5.5 text-orange-600" />,
      title: "Real Practical Competency",
      desc: "No pure memorization. We require students to build actual code compilers, design systems, or launch meta campaigns during their courses."
    },
    {
      icon: <ShieldCheck className="h-5.5 w-5.5 text-green-600" />,
      title: "Upholding Integrity",
      desc: "Our evaluations and certifications represent real student efforts. We provide sincere advice and lifetime learning pipelines."
    },
    {
      icon: <Rocket className="h-5.5 w-5.5 text-orange-600" />,
      title: "Empowering Students Globally",
      desc: "We focus heavily on freelancing and digital exports. Our goal is to enable students to earn foreign currency on global marketplaces."
    }
  ];

  const methodologySteps = [
    {
      step: "01",
      title: "Concept Induction",
      desc: "Every topic starts with intuitive conceptual introductions led by our senior mentors. No dry slides — we map logic visually."
    },
    {
      step: "02",
      title: "Live Lab Execution",
      desc: "Open your IDE or workspace. Write code, design layers, or audit SEO budgets side-by-side with your instructor in real-time."
    },
    {
      step: "03",
      title: "Capstone Projects",
      desc: "Consolidate your knowledge by building a major production-ready project that solves a real industry problem under agency standards."
    },
    {
      step: "04",
      title: "Strict Evaluation & Certs",
      desc: "Top experts review your portfolio. Receive a secure, online-verifiable graduation certificate that proves your functional skills."
    }
  ];

  return (
    <div className="pt-20">
      {/* 1. Page Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950/20 text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-xs font-bold text-orange-400 uppercase tracking-widest block">Get to Know Us</span>
          <h1 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-tight text-white">
            About Prolink Academy
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Bridging the gap between standard academic knowledge and fast-paced, high-income digital industries since 2018.
          </p>
        </div>
      </section>

      {/* 2. Academy Introduction & Vision/Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Intro Content */}
            <div className="space-y-6">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Our Legacy</span>
              <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 leading-tight">
                Empowering Over 15,000 Graduates Locally & Regionally
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Prolink Academy was founded with a single persistent goal: to revolutionize professional IT training in Pakistan. Standard educations often focus on outdated theoretical outlines; we build responsive software developers, visual graphic designers, conversions digital marketers, and AI specialists.
              </p>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Our campuses are designed around interactive labs instead of traditional desks. This hands-on, high-intensity model combined with veteran mentorship is why recruiters value our certificates above general degrees.
              </p>

              {/* Founder quote */}
              <div className="border-l-4 border-orange-600 pl-4 py-1.5 bg-orange-50/50 rounded-r-2xl pr-4">
                <p className="text-xs italic text-slate-600 leading-relaxed">
                  "At Prolink Academy, we measure success purely by our graduates' portfolios, their global freelancing metrics, and their employment placements."
                </p>
                <span className="block text-[11px] font-bold text-slate-800 mt-2">
                  — Engr. Farhan Qureshi, Founder & Lead Technical Mentor
                </span>
              </div>
            </div>

            {/* Mission & Vision cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-slate-50 border border-slate-200/85 rounded-3xl p-6 space-y-4">
                <div className="p-3 bg-orange-100 rounded-2xl w-fit text-orange-600">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="font-sans font-bold text-sm sm:text-base text-slate-900">Our Mission</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  To democratize high-end IT skills by offering accessible, high-tech labs and direct mentorship from industry authorities, turning novices into competent, placement-ready professionals.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200/85 rounded-3xl p-6 space-y-4">
                <div className="p-3 bg-green-100 rounded-2xl w-fit text-green-700">
                  <Rocket className="h-6 w-6" />
                </div>
                <h3 className="font-sans font-bold text-sm sm:text-base text-slate-900">Our Vision</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  To build Pakistan's most prominent and interactive technical skill incubator, boosting digital export revenue and placing our graduates in prominent software hubs worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="py-20 bg-slate-50/70 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Our DNA</span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 mt-2">
              Our Core Governing Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-3xl p-6 space-y-3 shadow-sm">
                <div className="p-2.5 bg-slate-50 rounded-xl w-fit">{v.icon}</div>
                <h3 className="font-sans font-bold text-sm sm:text-base text-slate-900">{v.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Teaching Methodology & Learning Process */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">The Prolink System</span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 mt-2">
              Our Proven Learning Methodology
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              An outcome-driven structure designed to secure maximum practical retention and build a solid portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Visual connector lines for desktop */}
            <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-slate-100 -translate-y-12 z-0"></div>

            {methodologySteps.map((item, i) => (
              <div key={i} className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-100 font-mono">{item.step}</span>
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                </div>
                <h3 className="font-sans font-bold text-sm sm:text-base text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Meet Our Team */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Expert Instruction</span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 mt-2">
              Meet Our Senior Mentors
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Learn directly from active developers, digital growth marketers, and artificial intelligence engineers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((m) => (
              <div
                key={m.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm group hover:shadow-md transition-shadow"
              >
                <div className="relative h-64 bg-slate-100">
                  <img
                    src={m.avatar}
                    alt={m.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                  {/* Social Handles */}
                  <div className="absolute bottom-4 right-4 flex space-x-2">
                    {["linkedin", "twitter"].map((soc) => (
                      <span key={soc} className="w-7 h-7 bg-white/90 backdrop-blur-sm hover:bg-orange-600 hover:text-white rounded-lg flex items-center justify-center text-slate-600 text-[10px] transition-colors cursor-pointer shadow-sm">
                        <i className={`fab fa-${soc}`}></i>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 space-y-1.5">
                  <h4 className="font-sans font-bold text-sm sm:text-base text-slate-900 leading-tight">{m.name}</h4>
                  <p className="text-xs text-orange-600 font-bold">{m.role}</p>
                  
                  <div className="text-[10px] space-y-1 pt-2 border-t border-slate-100 text-slate-500">
                    <p><span className="font-bold text-slate-700">Specialty:</span> {m.specialty}</p>
                    <p><span className="font-bold text-slate-700">Experience:</span> {m.experience}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Timeline Milestone section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Our Journey</span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 mt-2">
              Our Historic Timeline
            </h2>
          </div>

          <div className="space-y-8 relative">
            {/* Center line for desktop */}
            <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-orange-100"></div>

            {TIMELINE.map((evt, idx) => (
              <div key={idx} className="relative pl-12 space-y-1.5 animate-fadeIn">
                {/* Bullet */}
                <div className="absolute left-4 top-1.5 w-4 h-4 bg-orange-600 rounded-full border-4 border-white shadow-md flex items-center justify-center"></div>
                
                <span className="inline-block text-[10px] font-bold bg-orange-100 text-orange-800 px-3 py-0.5 rounded-full font-mono">
                  {evt.year}
                </span>
                <h4 className="font-sans font-bold text-sm sm:text-base text-slate-800">{evt.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">{evt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

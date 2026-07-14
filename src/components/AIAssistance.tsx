import React, { useState, useRef, useEffect } from "react";
import { 
  Sparkles, 
  Send, 
  Trash2, 
  GraduationCap, 
  Code, 
  FileText, 
  Clock, 
  MessageSquare, 
  Bot, 
  User, 
  Brain, 
  AlertCircle,
  HelpCircle
} from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
}

export default function AIAssistance() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: `### 🤖 Welcome to Prolink AI Academic Advisor!

I am your personal, futuristic tutor powered by **Gemini**. I can assist you with homework, code debugging, writing resumes, or generating custom study schedules.

**Select a quick starter block below or type your query in the prompt box!**`
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [selectedType, setSelectedType] = useState("general"); // general, homework, programming, resume, planner
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || userInput;
    if (!text.trim() || isLoading) return;

    setErrorMsg("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    if (!textToSend) setUserInput("");
    setIsLoading(true);

    try {
      // Build previous messages context (excluding welcome msg)
      const chatHistory = messages.slice(1).map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: chatHistory,
          type: selectedType
        })
      });

      if (!res.ok) {
        throw new Error("I failed to link with our AI brain. Please verify configurations.");
      }

      const data = await res.json();
      setMessages((prev) => [...prev, { role: "model", content: data.text }]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Connection issue. Please verify your GEMINI_API_KEY in Settings > Secrets.");
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: `⚠️ **Advisory Connection Alert**

I'm unable to reach our central Gemini AI models. 

**Quick Troubleshooting:**
- Ensure you have configured your \`GEMINI_API_KEY\` under the **Settings > Secrets** panel in the top-right menu of your AI Studio workspace.
- Check your local network or try restarting your server.`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "model",
        content: `### 🤖 Welcome to Prolink AI Academic Advisor!

I am your personal, futuristic tutor powered by **Gemini**. I can assist you with homework, code debugging, writing resumes, or generating custom study schedules.

**Select a quick starter block below or type your query in the prompt box!**`
      }
    ]);
    setErrorMsg("");
  };

  const handleQuickStarter = (text: string, typeKey: string) => {
    setSelectedType(typeKey);
    handleSendMessage(text);
  };

  const starters = [
    {
      icon: <GraduationCap className="h-5 w-5 text-green-600" />,
      title: "Homework Help",
      type: "homework",
      prompt: "Can you explain the difference between Relational (SQL) and Non-Relational (NoSQL) databases with practical examples?",
      desc: "Detailed, conceptual logic guides."
    },
    {
      icon: <Code className="h-5 w-5 text-orange-600" />,
      title: "Coding Assistant",
      type: "programming",
      prompt: "Can you help me write a React component that fetches data from an API, handles a loading spinner, and handles errors gracefully?",
      desc: "Review scripts & solve bug flags."
    },
    {
      icon: <FileText className="h-5 w-5 text-green-600" />,
      title: "Resume CV Builder",
      type: "resume",
      prompt: "I am a beginner React developer looking to get an internship. What are 5 key achievements I can add to my resume, and what action verbs should I use?",
      desc: "Format professional achievement layouts."
    },
    {
      icon: <Clock className="h-5 w-5 text-orange-600" />,
      title: "Custom Study Planner",
      type: "planner",
      prompt: "Generate a custom 4-week study timeline for learning WordPress & Elementor, spending 2 hours each day.",
      desc: "Time allocations & milestone structures."
    }
  ];

  return (
    <div className="pt-20">
      {/* 1. Futuristic Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950/20 text-white py-16 lg:py-20 relative overflow-hidden border-b border-orange-950">
        {/* Futuristic glowing grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
            <Brain className="h-4 w-4 shrink-0" />
            <span>Prolink Core AI Lab</span>
          </div>
          <h1 className="font-sans font-black text-3xl sm:text-5xl tracking-tight text-white">
            AI Student Assistant & Counselor
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Get instant guidance, resolve complex algorithms, design study planners, and prepare resume achievements with Gemini.
          </p>
        </div>
      </section>

      {/* 2. Quick Starters Grid */}
      <section className="py-12 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Pre-configured Advisories</span>
            <p className="font-sans font-bold text-lg text-slate-800 mt-1">Select a Mode and Ask AI</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {starters.map((st, idx) => (
              <div
                key={idx}
                onClick={() => handleQuickStarter(st.prompt, st.type)}
                className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-orange-50 transition-colors">
                    {st.icon}
                  </div>
                  <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded uppercase">
                    {st.type}
                  </span>
                </div>
                <h3 className="font-sans font-bold text-xs sm:text-sm text-slate-800 group-hover:text-orange-600 transition-colors">
                  {st.title}
                </h3>
                <p className="text-[11px] text-slate-500 leading-normal mt-1">{st.desc}</p>
                <span className="text-[10px] font-bold text-slate-400 group-hover:text-orange-600 inline-flex items-center space-x-1 mt-4 transition-colors">
                  <span>Try starter</span>
                  <span>&rarr;</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Chat Console */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden shadow-2xl flex flex-col h-[580px]">
            {/* Console Header */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-2.5 h-2.5 bg-orange-500 rounded-full animate-ping"></div>
                <div className="bg-orange-600/20 text-orange-400 p-2 rounded-xl border border-orange-500/20">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs sm:text-sm text-white">Gemini Advisor</h4>
                  <p className="text-[10px] text-slate-400">Prolink Educational Assistant Engine</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {/* Advisor Modes Select */}
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-xs text-slate-200 px-3 py-1.5 rounded-xl focus:outline-none focus:border-orange-500 cursor-pointer"
                >
                  <option value="general">Standard Advisor</option>
                  <option value="homework">Homework Help</option>
                  <option value="programming">Coding Assistant</option>
                  <option value="resume">Resume CV Builder</option>
                  <option value="planner">Study Planner</option>
                </select>

                <button
                  onClick={clearChat}
                  title="Clear chat log"
                  className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-all cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
                >
                  <div className="flex space-x-2.5 max-w-[85%] items-start">
                    {m.role === "model" && (
                      <div className="bg-orange-600 text-white p-1.5 rounded-lg shrink-0 mt-1 shadow-md">
                        <Bot className="h-3.5 w-3.5" />
                      </div>
                    )}
                    <div
                      className={`rounded-2xl p-4 text-xs leading-relaxed border ${
                        m.role === "user"
                          ? "bg-orange-600 text-white border-orange-500/20 rounded-tr-none"
                          : "bg-slate-800/80 text-slate-100 border-slate-700/60 rounded-tl-none whitespace-pre-wrap"
                      }`}
                    >
                      {m.role === "model" ? (
                        <div className="prose prose-invert prose-xs text-xs">
                          {/* Parse bold titles and list markers manually for cleaner styling */}
                          {m.content.split("\n").map((line, lIdx) => {
                            if (line.startsWith("###")) {
                              return <h3 key={lIdx} className="font-bold text-sm text-orange-400 mt-3 mb-1.5">{line.replace("###", "").trim()}</h3>;
                            }
                            if (line.startsWith("##")) {
                              return <h2 key={lIdx} className="font-bold text-base text-orange-300 mt-4 mb-2">{line.replace("##", "").trim()}</h2>;
                            }
                            if (line.startsWith("*") || line.startsWith("-")) {
                              return (
                                <div key={lIdx} className="flex items-start space-x-1.5 pl-2 my-1">
                                  <span className="text-orange-400 shrink-0 mt-0.5">•</span>
                                  <span>{line.substring(1).trim()}</span>
                                </div>
                              );
                            }
                            return <p key={lIdx} className="mb-2 leading-relaxed">{line}</p>;
                          })}
                        </div>
                      ) : (
                        <span>{m.content}</span>
                      )}
                    </div>
                    {m.role === "user" && (
                      <div className="bg-slate-700 text-slate-200 p-1.5 rounded-lg shrink-0 mt-1 shadow-md">
                        <User className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start animate-pulse">
                  <div className="flex space-x-2.5 max-w-[85%] items-start">
                    <div className="bg-orange-600 text-white p-1.5 rounded-lg shrink-0 mt-1 shadow-md">
                      <Bot className="h-3.5 w-3.5 animate-spin" />
                    </div>
                    <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 text-xs text-slate-400 rounded-tl-none flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                      <span>Advisor is drafting a response...</span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Error alerts */}
            {errorMsg && (
              <div className="bg-rose-950/40 border-t border-rose-800/60 px-6 py-2.5 flex items-center space-x-2 text-rose-400 text-[11px] animate-fadeIn">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Text Input Row */}
            <div className="bg-slate-950 p-4 border-t border-slate-800">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center space-x-2"
              >
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder={`Ask anything regarding ${selectedType === "general" ? "your study career" : selectedType} program...`}
                  className="flex-1 bg-slate-800 border border-slate-700 focus:border-orange-500 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
                />
                <button
                  type="submit"
                  disabled={!userInput.trim() || isLoading}
                  className="bg-orange-600 hover:bg-orange-700 disabled:bg-slate-800 disabled:text-slate-600 text-white p-3 rounded-xl transition-colors shrink-0 active:scale-95 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Tips on leveraging AI */}
      <section className="py-16 bg-slate-50 border-t border-b border-slate-200/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center mb-6">
            <h3 className="font-sans font-bold text-xl text-slate-800">Tips for Leveraging Prolink AI</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-600 leading-relaxed">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <h4 className="font-bold text-slate-800 flex items-center space-x-2">
                <HelpCircle className="h-4 w-4 text-orange-500 shrink-0" />
                <span>Format Specificity</span>
              </h4>
              <p>For coding assistance, paste the exact error codes you receive or specify your preferred programming language and framework version (e.g. React 19 or Python 3.11).</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <h4 className="font-bold text-slate-800 flex items-center space-x-2">
                <HelpCircle className="h-4 w-4 text-green-600 shrink-0" />
                <span>Milestone Schedules</span>
              </h4>
              <p>When asking for study planners, specify how many hours you have available per day or if you have specific milestones like a freelancing target date.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

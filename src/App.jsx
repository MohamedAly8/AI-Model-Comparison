import React, { useState } from "react";
import {
  MessageSquare,
  Database,
  Bot,
  ArrowRight,
  Brain,
  FileText,
  Settings,
  Search,
  CheckCircle,
  ExternalLink,
  Zap,
} from "lucide-react";

const AIComparison = () => {
  const [activeTab, setActiveTab] = useState("chatbot");

  const descriptions = {
    chatbot: {
      title: "Standard Chatbot",
      role: "The Conversationalist",
      icon: <MessageSquare className="w-8 h-8 text-blue-500" />,
      color: "bg-blue-50 border-blue-200",
      btnColor: "bg-blue-600 hover:bg-blue-700",
      textColor: "text-blue-800",
      description:
        "A standard LLM (Large Language Model) that relies solely on its training data. It has no access to the outside world or your private data.",
      analogy:
        "Like a professor who has memorized a library of books but hasn't read the news in 2 years and cannot access the internet.",
      strengths: [
        "Creative writing",
        "General knowledge",
        "Coding help",
        "Summarization",
      ],
      weaknesses: [
        "Outdated information",
        "Hallucinations",
        "Cannot access private data",
        "Cannot perform actions",
      ],
      flow: [
        { icon: <MessageSquare size={20} />, label: "User Prompt" },
        { icon: <ArrowRight size={20} />, label: "" },
        { icon: <Brain size={20} />, label: "LLM (Training Data)" },
        { icon: <ArrowRight size={20} />, label: "" },
        { icon: <FileText size={20} />, label: "Response" },
      ],
    },
    rag: {
      title: "RAG App",
      role: "The Researcher",
      subtitle: "(Retrieval-Augmented Generation)",
      icon: <Database className="w-8 h-8 text-purple-500" />,
      color: "bg-purple-50 border-purple-200",
      btnColor: "bg-purple-600 hover:bg-purple-700",
      textColor: "text-purple-800",
      description:
        "An AI that looks up relevant information from a specific knowledge base (like your company PDFs or database) before answering.",
      analogy:
        "Like a student taking an open-book test. They don't memorize everything; they look up the specific answer in the textbook to ensure it's correct.",
      strengths: [
        "Accurate, grounded answers",
        "Uses your private data",
        "Reduces hallucinations",
        "Cites sources",
      ],
      weaknesses: [
        "Cannot perform actions",
        "Limited by search quality",
        "Slightly slower than standard chat",
      ],
      flow: [
        { icon: <MessageSquare size={20} />, label: "User Prompt" },
        { icon: <ArrowRight size={20} />, label: "" },
        { icon: <Search size={20} />, label: "Search Database" },
        { icon: <ArrowRight size={20} />, label: "Context" },
        { icon: <Brain size={20} />, label: "LLM + Context" },
        { icon: <ArrowRight size={20} />, label: "" },
        { icon: <FileText size={20} />, label: "Accurate Answer" },
      ],
    },
    agent: {
      title: "AI Agent",
      role: "The Worker",
      icon: <Bot className="w-8 h-8 text-emerald-500" />,
      color: "bg-emerald-50 border-emerald-200",
      btnColor: "bg-emerald-600 hover:bg-emerald-700",
      textColor: "text-emerald-800",
      description:
        "An autonomous system that can reason, plan, and use tools to complete complex tasks. It works in a loop until the job is done.",
      analogy:
        "Like a smart intern. You give them a goal ('Plan a trip'), and they check flights, book hotels, and send you the itinerary without needing step-by-step instructions.",
      strengths: [
        "Autonomous action",
        "Multi-step reasoning",
        "Can use tools (API, Email, Web)",
        "Self-correction",
      ],
      weaknesses: [
        "More expensive to run",
        "Can get stuck in loops",
        "Higher latency",
        "Complex to build",
      ],
      flow: [
        { icon: <MessageSquare size={20} />, label: "Goal" },
        { icon: <ArrowRight size={20} />, label: "" },
        { icon: <Brain size={20} />, label: "Reasoning & Planning" },
        { icon: <ArrowRight size={20} />, label: "" },
        { icon: <Settings size={20} />, label: "Use Tools (Web, API)" },
        { icon: <ArrowRight size={20} />, label: "Result" },
        { icon: <CheckCircle size={20} />, label: "Task Complete" },
      ],
    },
  };

  const current = descriptions[activeTab];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg font-sans">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          AI Architecture Comparison
        </h1>
      </div>

      {/* Navigation Tabs */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8">
        {Object.keys(descriptions).map((key) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-4 px-2 rounded-lg transition-all border-2 ${
              activeTab === key
                ? `${descriptions[key].color} ${descriptions[key].textColor} border-current shadow-sm`
                : "bg-gray-50 border-transparent text-gray-500 hover:bg-gray-100"
            }`}
          >
            {descriptions[key].icon}
            <div className="text-center sm:text-left">
              <span className="block font-bold text-sm sm:text-base">
                {descriptions[key].title}
              </span>
              <span className="hidden sm:block text-xs opacity-75">
                {descriptions[key].role}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div
        className={`rounded-xl border p-6 sm:p-8 transition-all duration-300 ${current.color} bg-opacity-30`}
      >
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Column: Description */}
          <div className="flex-1 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg bg-white shadow-sm`}>
                  {current.icon}
                </div>
                <div>
                  <h2 className={`text-2xl font-bold ${current.textColor}`}>
                    {current.title}
                  </h2>
                  {current.subtitle && (
                    <p className="text-sm text-gray-500">{current.subtitle}</p>
                  )}
                </div>
              </div>
              <p className="text-slate-700 text-lg leading-relaxed">
                {current.description}
              </p>
            </div>

            <div className="bg-white/60 p-4 rounded-lg border border-white/50">
              <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                <Zap size={16} className="text-amber-500" /> Best Analogy
              </h3>
              <p className="text-slate-600 italic">"{current.analogy}"</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-500">
                  Strengths
                </h4>
                <ul className="space-y-1">
                  {current.strengths.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle
                        size={16}
                        className="text-green-500 mt-0.5 shrink-0"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-500">
                  Weaknesses
                </h4>
                <ul className="space-y-1">
                  {current.weaknesses.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Flow */}
          <div className="flex-1">
            <h3 className="text-center font-semibold text-slate-500 mb-4 text-sm uppercase tracking-wide">
              How it Works
            </h3>
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 h-full flex flex-col justify-center items-center space-y-4">
              {current.flow.map((step, index) => (
                <div key={index} className="flex flex-col items-center w-full">
                  {step.label === "" ? (
                    <div className="h-8 w-0.5 bg-slate-200 my-1 relative">
                      <ArrowRight
                        size={16}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-400 rotate-90"
                      />
                    </div>
                  ) : (
                    <div
                      className={`flex items-center gap-3 w-full p-3 rounded-lg border ${
                        index === 0
                          ? "bg-slate-50 border-slate-200"
                          : index === current.flow.length - 1
                          ? "bg-green-50 border-green-200"
                          : "bg-white border-slate-200 shadow-sm"
                      }`}
                    >
                      <div
                        className={`p-2 rounded-md ${current.color} bg-opacity-50 text-slate-700`}
                      >
                        {step.icon}
                      </div>
                      <span className="font-medium text-slate-700 text-sm">
                        {step.label}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-xs text-gray-500">
        <div className="p-3 bg-gray-50 rounded-lg">
          <span className="font-bold block text-gray-700 mb-1">
            Knowledge Source
          </span>
          {activeTab === "chatbot"
            ? "Training Data (Cut-off date)"
            : activeTab === "rag"
            ? "External Database (Real-time)"
            : "Training + Tools + Environment"}
        </div>
        <div className="p-3 bg-gray-50 rounded-lg">
          <span className="font-bold block text-gray-700 mb-1">Autonomy</span>
          {activeTab === "chatbot"
            ? "None (Reactive)"
            : activeTab === "rag"
            ? "Low (Retrieves then Answers)"
            : "High (Plans & Executes)"}
        </div>
        <div className="p-3 bg-gray-50 rounded-lg">
          <span className="font-bold block text-gray-700 mb-1">
            Best Use Case
          </span>
          {activeTab === "chatbot"
            ? "Casual Chat / Brainstorming"
            : activeTab === "rag"
            ? "Customer Support / Q&A on Docs"
            : "Workflow Automation / Research"}
        </div>
      </div>
    </div>
  );
};

export default AIComparison;

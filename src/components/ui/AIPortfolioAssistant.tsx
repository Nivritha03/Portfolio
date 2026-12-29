"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot, ExternalLink, Cpu } from "lucide-react";
import { usePortfolioTheme } from "@/context/ThemeContext";
import { openEmailDraft } from "@/utils/email";
import { PATENT } from "@/constants/patent";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  source?: string;
}

export function AIPortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "bot",
      text: "Hi! I'm NivOS AI, powered by Groq LPUs. Ask me anything about Nivritha's AI patents, engineering projects, tech stack, GitHub repositories, or career experience!",
      timestamp: "Just now",
      source: "groq",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { accentHex } = usePortfolioTheme();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (userQuery?: string) => {
    const textToSend = (userQuery || input).trim();
    if (!textToSend) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!userQuery) setInput("");
    setIsTyping(true);

    try {
      const chatPayload = messages
        .slice(-5)
        .map((m) => ({
          role: m.sender === "user" ? "user" : "assistant",
          content: m.text,
        }))
        .concat([{ role: "user", content: textToSend }]);

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatPayload,
        }),
      });

      if (!res.ok) {
        throw new Error("Chat request failed");
      }

      const data = await res.json();
      const botReply = data.reply || "I'm here to help you explore Nivritha's engineering work and AI projects!";

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: botReply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          source: data.source,
        },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: `Nivritha is an AI Systems Engineer with a published patent in adaptive education (${PATENT.title}, App No: ${PATENT.applicationNumber}, Published: ${PATENT.publicationDate}).\n\n• ${PATENT.searchLabel}: ${PATENT.searchUrl}\n• GitHub: https://github.com/Nivritha03\n• Email: nivritha.pola@gmail.com\n• LinkedIn: https://www.linkedin.com/in/nivritha-pola-b8b4b52a0`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    "Give GitHub link",
    "Tell me about her AI patent",
    "Show featured projects",
    "What is her tech stack?",
    "How to contact Nivritha?",
  ];

  // Helper to render interactive links, emails, and markdown text
  const renderMessageContent = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);

    return parts.map((part, index) => {
      if (part.match(urlRegex)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#FFD700] underline font-mono hover:text-amber-300 transition-colors break-all"
          >
            <span>{part}</span>
            <ExternalLink className="w-3 h-3 inline shrink-0" />
          </a>
        );
      }

      if (part.includes("nivritha.pola@gmail.com")) {
        const emailParts = part.split("nivritha.pola@gmail.com");
        return (
          <span key={index}>
            {emailParts.map((ePart, eIdx, arr) => (
              <span key={eIdx}>
                {ePart}
                {eIdx < arr.length - 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      openEmailDraft();
                    }}
                    className="text-[#FFD700] underline font-mono hover:text-amber-300 transition-colors cursor-pointer inline"
                  >
                    nivritha.pola@gmail.com
                  </button>
                )}
              </span>
            ))}
          </span>
        );
      }

      return <span key={index}>{part}</span>;
    });
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-[#111218] border border-white/20 text-white shadow-[0_0_30px_rgba(0,0,0,0.8)] hover:scale-105 active:scale-95 transition-transform flex items-center gap-2.5 group"
        whileHover={{ borderColor: accentHex }}
        data-cursor="Chat"
      >
        <div className="relative">
          <Bot className="w-5 h-5 text-white" />
          <span
            className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full animate-ping"
            style={{ backgroundColor: accentHex }}
          />
          <span
            className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: accentHex }}
          />
        </div>
        <span className="text-xs font-mono font-bold pr-1 hidden sm:inline flex items-center gap-1.5">
          Ask NivOS <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-[#FFD700] border border-amber-500/40">Groq</span>
        </span>
      </motion.button>

      {/* Chat Window Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 sm:right-6 z-[70] w-[92vw] sm:w-[430px] h-[550px] max-h-[calc(100vh-130px)] rounded-3xl bg-[#0f1016]/95 backdrop-blur-2xl border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 px-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center border"
                  style={{ borderColor: `${accentHex}50`, backgroundColor: `${accentHex}20` }}
                >
                  <Cpu className="w-4 h-4" style={{ color: accentHex }} />
                </div>
                <div>
                  <h4 className="text-sm font-space font-bold text-white flex items-center gap-2">
                    NivOS AI Assistant
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#FFD700]/15 text-[#FFD700] border border-[#FFD700]/30">
                      GROQ LPU
                    </span>
                  </h4>
                  <p className="text-[10px] font-mono text-gray-400">Ultra low-latency Llama 3 engine</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Suggestions */}
            <div className="p-2.5 px-4 bg-white/[0.01] border-b border-white/5 flex gap-2 overflow-x-auto scrollbar-none">
              {quickPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(prompt)}
                  className="whitespace-nowrap px-2.5 py-1 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-[10px] font-mono text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Messages Feed */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.sender === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5 border border-white/10">
                      <Bot className="w-3.5 h-3.5 text-gray-300" />
                    </div>
                  )}
                  <div
                    className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-white text-black font-medium rounded-tr-xs"
                        : "bg-white/5 border border-white/10 text-gray-200 rounded-tl-xs whitespace-pre-line"
                    }`}
                  >
                    {renderMessageContent(msg.text)}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 items-center text-gray-400">
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                    <Bot className="w-3.5 h-3.5 text-gray-300" />
                  </div>
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex gap-1.5 items-center">
                    <span className="text-[10px] font-mono text-[#FFD700] mr-1">Groq LPUs streaming</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-white/10 bg-black/40 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Groq AI about projects, skills, GitHub..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-white/30 font-mono"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2 rounded-xl text-black font-bold disabled:opacity-30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                style={{ backgroundColor: accentHex }}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

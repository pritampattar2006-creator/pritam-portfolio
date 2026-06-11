"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiChatBubbleLeftRight, HiPaperAirplane, HiXMark } from "react-icons/hi2";
import { education, profile, projects, skills, socials } from "@/lib/data";

type Message = { from: "bot" | "user"; text: string };

const quickReplies = [
  "Who are you?",
  "What are your skills?",
  "Show me your projects",
  "How can I contact you?",
];

function getReply(question: string): string {
  const q = question.toLowerCase();

  if (q.includes("who") || q.includes("about")) {
    return `I'm ${profile.name}, ${profile.role}. ${profile.bio}`;
  }
  if (q.includes("skill")) {
    return `My core skills include ${skills.map((s) => s.title).join(", ")}.`;
  }
  if (q.includes("project")) {
    return `Some of my projects: ${projects
      .map((p) => p.title)
      .join(", ")}. Check the Projects section for details!`;
  }
  if (q.includes("contact") || q.includes("email") || q.includes("reach")) {
    return `You can reach me at ${profile.email} or use the contact form below. I'm also on ${socials
      .map((s) => s.name)
      .join(", ")}.`;
  }
  if (q.includes("education") || q.includes("study") || q.includes("college")) {
    return `Education: ${education.map((e) => e.title).join(" -> ")}. Currently pursuing ${
      education[education.length - 1].title
    }.`;
  }

  return "Thanks for your message! Feel free to explore the portfolio sections, or ask me about my skills, projects, education or how to get in touch.";
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "bot",
      text: `Hey! I'm ${profile.name}'s virtual assistant. Ask me anything about his work.`,
    },
  ]);
  const [input, setInput] = useState("");

  function send(text: string) {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: "user", text }, { from: "bot", text: getReply(text) }]);
    setInput("");
  }

  return (
    <div className="fixed bottom-6 right-6 z-[95]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card mb-4 flex h-[28rem] w-[20rem] flex-col overflow-hidden bg-surface sm:w-[22rem]"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <div>
                <p className="font-bold">Portfolio Assistant</p>
                <p className="text-xs text-muted">Ask about {profile.name}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-xl text-muted hover:text-accent"
                aria-label="Close chat"
              >
                <HiXMark />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.from === "bot"
                      ? "bg-white/5 text-foreground"
                      : "ml-auto bg-gradient-to-r from-accent to-accent-2 text-[#06080f]"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 p-3">
              <div className="mb-2 flex flex-wrap gap-2">
                {quickReplies.map((q) => (
                  <button key={q} onClick={() => send(q)} className="btn-pill text-[11px]">
                    {q}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="input flex-1 py-2.5"
                />
                <button type="submit" className="badge-icon h-11 w-11 text-lg" aria-label="Send">
                  <HiPaperAirplane />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full text-2xl text-[#06080f] shadow-lg shadow-accent/30"
        style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}
        aria-label="Toggle chat"
      >
        {open ? <HiXMark /> : <HiChatBubbleLeftRight />}
      </motion.button>
    </div>
  );
}

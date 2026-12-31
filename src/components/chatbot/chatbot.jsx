"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Send, X } from "lucide-react";
import { apiRequest } from "@/lib/api-contract";
import { useSession } from "@/lib/auth-client";

export const OPEN_CHAT_EVENT = "krishihaat:open-chat";

const greeting = {
  role: "assistant",
  content: "হ্যালো! I’m the KrishiHaat harvest assistant. Tell me the crop, kg and district you need, in Bangla or English.",
};

export default function Chatbot() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([greeting]);
  const messagesEndRef = useRef(null);
  const role = session?.user?.role;

  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, open);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, open);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isLoading, isOpen]);

  async function handleSubmit(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;

    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsLoading(true);
    try {
      const { reply } = await apiRequest("/api/ai/chat", {
        method: "POST",
        authenticated: true,
        body: JSON.stringify({ messages: nextMessages.slice(-12) }),
      });
      setMessages((previous) => [...previous, { role: "assistant", content: reply }]);
    } catch (requestError) {
      setError(requestError.message || "The assistant is unavailable. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {isOpen && (
        <section className="chat-panel" aria-label="AI harvest assistant">
          <div className="chat-panel-head">
            <div><strong>Harvest Assistant</strong><small>Answers from today’s open batches</small></div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat"><X size={18} /></button>
          </div>
          <div className="chat-panel-body" aria-live="polite">
            {messages.map((message, index) => <p key={index} className={`chat-bubble ${message.role}`}>{message.content}</p>)}
            {isLoading && <p className="chat-bubble assistant">Looking through the harvests…</p>}
            {error && <p className="input-error" role="alert">{error}</p>}
            <div ref={messagesEndRef} />
          </div>
          {role === "user" ? (
            <form onSubmit={handleSubmit} className="chat-panel-form">
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="I need 10 kg of mango…" aria-label="Your message" />
              <button type="submit" disabled={!input.trim() || isLoading} aria-label="Send"><Send size={17} /></button>
            </form>
          ) : (
            <p className="chat-panel-note">
              {role ? "The assistant is available to buyer accounts." : <><Link href={`/login?callbackURL=${encodeURIComponent(pathname)}`}>Log in</Link> with a buyer account to chat.</>}
            </p>
          )}
        </section>
      )}
      <button type="button" className="chat-toggle" onClick={() => setIsOpen((open) => !open)}>
        <MessageCircle size={18} /> {isOpen ? "Close chat" : "Chat with us"}
      </button>
    </>
  );
}

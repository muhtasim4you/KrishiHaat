"use client";

import { useState } from "react";
import PublicLayout from "@/components/public/PublicLayout";
import { batches } from "@/data/krishihaat";
import { useSession } from "@/lib/auth-client";
import { API_BASE_URL, apiRequest } from "@/lib/api-contract";
import { Bot, LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";

export default function AssistantPage() {
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  const [messages,setMessages]=useState([{role:"assistant",text:"Hello! I’m the KrishiHaat harvest assistant. Tell me your crop, quantity and district."}]);
  const { data: session } = useSession();
  async function submit(event) {
    event.preventDefault();
    const prompt = message.trim();
    if (!prompt || busy) return;
    if (session?.user?.role && session.user.role !== "user") {
      toast.error("The harvest assistant is available to buyer accounts.");
      return;
    }
    setMessages((items)=>[...items,{role:"user",text:prompt}]);
    setMessage("");
    setBusy(true);
    try {
      const answer = API_BASE_URL
        ? await apiRequest("/api/ai/assistant", { method:"POST", authenticated:true, body:JSON.stringify({ message:prompt }) })
        : { answer:`I found ${batches.filter((batch)=>batch.status==="open" && batch.availableKg > 0).length} open harvests in the preview data. Try asking about mangoes in Rajshahi, rice in Jashore or another crop and district.` };
      setMessages((items)=>[...items,{role:"assistant",text:answer.answer || answer.message || "I couldn't find a recommendation for that request."}]);
    } catch (error) {
      toast.error(error.message || "The harvest assistant is temporarily unavailable.");
      setMessages((items)=>[...items,{role:"assistant",text:"I’m having trouble reaching the harvest service right now. Please try again in a moment."}]);
    } finally {
      setBusy(false);
    }
  }
  return <PublicLayout><section className="page-hero compact"><div className="container"><p className="eyebrow">Harvest Assistant</p><h1>Find your next harvest</h1><p>Tell us what you need and get recommendations based on open batches.</p></div></section><section className="section"><div className="container assistant-layout"><div className="chat-window"><div className="chat-heading"><span><Bot size={20}/></span><div><strong>KrishiHaat Assistant</strong><small>{API_BASE_URL ? "Connected to the harvest service" : "Preview mode · sample harvest data"}</small></div></div><div className="chat-messages">{messages.map((item,index)=><div key={index} className={`chat-message ${item.role}`}>{item.text}</div>)}{busy&&<div className="chat-message assistant typing"><LoaderCircle size={16}/> Looking through harvests…</div>}</div><form className="chat-form" onSubmit={submit}><input value={message} onChange={(event)=>setMessage(event.target.value)} placeholder="I need 10 kg of mango in Dhaka…" disabled={busy}/><button type="submit" aria-label="Send" disabled={busy || !message.trim()}><Send size={18}/></button></form></div></div></section></PublicLayout>;
}

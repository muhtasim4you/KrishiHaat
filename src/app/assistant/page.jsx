"use client";

import { useState } from "react";
import PublicLayout from "@/components/public/PublicLayout";
import { batches } from "@/data/krishihaat";
import { Bot, Send } from "lucide-react";

export default function AssistantPage() {
  const [message,setMessage]=useState("");
  const [messages,setMessages]=useState([{role:"assistant",text:"Hello! I’m the KrishiHaat harvest assistant. Tell me your crop, quantity and district."}]);
  function submit(){if(!message.trim())return; setMessages((items)=>[...items,{role:"user",text:message},{role:"assistant",text:`I found ${batches.filter((batch)=>batch.status==="open").length} open harvests. Share a crop or district and I’ll narrow the recommendations.`}]);setMessage("");}
  return <PublicLayout><section className="page-hero compact"><div className="container"><p className="eyebrow">Gemini-ready assistant</p><h1>Find your next harvest</h1></div></section><section className="section"><div className="container assistant-layout"><div className="chat-window"><div className="chat-heading"><span><Bot size={20}/></span><div><strong>KrishiHaat Assistant</strong><small>Uses open-batch data</small></div></div><div className="chat-messages">{messages.map((item,index)=><div key={index} className={`chat-message ${item.role}`}>{item.text}</div>)}</div><form className="chat-form" onSubmit={(event)=>{event.preventDefault();submit(event)}}><input value={message} onChange={(event)=>setMessage(event.target.value)} placeholder="I need 10 kg of mango in Dhaka…" /><button type="submit" aria-label="Send"><Send size={18}/></button></form></div></div></section></PublicLayout>;
}

"use client";import { motion } from "framer-motion";import { ArrowLeft, Send } from "lucide-react";import Link from "next/link";import { useState } from "react";import { getDailyCount, incrementDaily } from "@/lib/store";
export default function AskPage(){
  const[question,setQuestion]=useState("");const[result,setResult]=useState<any>(null);const[loading,setLoading]=useState(false);
  const ask=async()=>{if(!question.trim()||getDailyCount()>=3)return;setLoading(true);incrementDaily();
    try{const res=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question})});setResult(await res.json())}catch{}finally{setLoading(false)}};
  return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Dashboard</Link>
    <h1 className="text-2xl font-black mb-4">Ask Smart Money</h1>
    <p className="text-xs text-gray-500 mb-4">{3-getDailyCount()} questions left today</p>
    <div className="flex gap-2 mb-6"><input value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>e.key==="Enter"&&ask()} placeholder="Should I pay off debt or save first?" className="flex-1 px-4 py-2.5 rounded-xl bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#22C55E]"/><button onClick={ask} disabled={!question.trim()||loading} className="w-10 h-10 rounded-xl green-gradient flex items-center justify-center text-white disabled:opacity-30"><Send size={16}/></button></div>
    {loading&&<div className="text-center py-8"><p className="text-gray-400">Thinking...</p></div>}
    {result&&<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="space-y-4">
      <div className="glass rounded-xl p-5">{result.answer?.split("\n").filter(Boolean).map((p:string,i:number)=><p key={i} className="text-sm text-gray-300 leading-relaxed mb-2">{p}</p>)}</div>
      <div className="glass rounded-xl p-4" style={{borderColor:"rgba(34,197,94,0.2)"}}><p className="text-xs text-[#22C55E] mb-1">Do this today</p><p className="text-sm text-gray-300">{result.action_step}</p></div>
      <p className="text-xs text-gray-500 italic">{result.disclaimer}</p>
    </motion.div>}
  </div></div>);
}

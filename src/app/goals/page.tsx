"use client";import { motion } from "framer-motion";import { ArrowLeft, Plus, Target } from "lucide-react";import Link from "next/link";import { useEffect, useState } from "react";import { addGoal, getGoals, type Goal } from "@/lib/store";
export default function GoalsPage(){
  const[goals,setGoals]=useState<Goal[]>([]);const[showNew,setShowNew]=useState(false);const[name,setName]=useState("");const[target,setTarget]=useState(1000);
  useEffect(()=>{setGoals(getGoals())},[]);
  const create=()=>{if(!name)return;addGoal({id:`g-${Date.now()}`,name,target,current:0,monthly:Math.round(target/6)});setGoals(getGoals());setShowNew(false);setName("")};
  return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6"><Link href="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm"><ArrowLeft size={16}/>Dashboard</Link><button onClick={()=>setShowNew(true)} className="px-3 py-1.5 rounded-lg glass text-sm flex items-center gap-1"><Plus size={14}/>New Goal</button></div>
    <h1 className="text-2xl font-black mb-6">Goals</h1>
    {showNew&&<motion.div initial={{opacity:0}} animate={{opacity:1}} className="glass rounded-xl p-4 mb-4 space-y-3">
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Goal name" className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#22C55E]"/>
      <input type="number" value={target} onChange={e=>setTarget(parseInt(e.target.value)||0)} placeholder="Target amount" className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-[#334155] text-sm tabular focus:outline-none focus:border-[#22C55E]"/>
      <div className="flex gap-2"><button onClick={()=>setShowNew(false)} className="flex-1 py-2 rounded-lg glass text-sm">Cancel</button><button onClick={create} disabled={!name} className="flex-1 py-2 rounded-lg green-gradient text-white text-sm font-bold disabled:opacity-30">Create</button></div>
    </motion.div>}
    {goals.length===0&&!showNew?<div className="text-center py-12"><Target size={32} className="text-gray-600 mx-auto mb-3"/><p className="text-gray-500">No goals yet.</p></div>:
    <div className="space-y-3">{goals.map(g=>{const pct=g.target>0?(g.current/g.target)*100:0;return(<div key={g.id} className="glass rounded-xl p-4">
      <div className="flex items-center justify-between mb-2"><p className="font-bold text-sm">{g.name}</p><span className="text-sm tabular" style={{color:"#22C55E"}}>${g.current} / ${g.target}</span></div>
      <div className="w-full h-2 rounded-full bg-[#1E293B] overflow-hidden"><div className="h-full rounded-full" style={{width:`${pct}%`,backgroundColor:"#22C55E"}}/></div>
      <p className="text-xs text-gray-500 mt-1">${g.monthly}/mo to reach in 6 months</p>
    </div>)})}</div>}
  </div></div>);
}

"use client";import { motion } from "framer-motion";import { ArrowLeft, DollarSign, Plus, Target, TrendingUp } from "lucide-react";import Link from "next/link";import { useEffect, useState } from "react";import { addExpense, CATS, getCatSpending, getHealthScore, getMonthlySpending, getProfile, type Expense } from "@/lib/store";
export default function DashboardPage(){
  const[profile,setProfile]=useState<any>(null);const[monthSpend,setMonthSpend]=useState(0);const[score,setScore]=useState(40);const[cats,setCats]=useState<Record<string,number>>({});
  const[showAdd,setShowAdd]=useState(false);const[amt,setAmt]=useState(0);const[cat,setCat]=useState("Food");const[note,setNote]=useState("");
  useEffect(()=>{setProfile(getProfile());setMonthSpend(getMonthlySpending());setScore(getHealthScore());setCats(getCatSpending())},[]);
  const addExp=()=>{if(!amt)return;addExpense({id:`e-${Date.now()}`,amount:amt,category:cat,note,date:new Date().toISOString()});setShowAdd(false);setAmt(0);setNote("");setMonthSpend(getMonthlySpending());setScore(getHealthScore());setCats(getCatSpending())};
  const scoreColor=score>70?"#22C55E":score>40?"#EAB308":"#EF4444";
  return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6"><Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm"><ArrowLeft size={16}/>Back</Link><button onClick={()=>setShowAdd(true)} className="px-3 py-1.5 rounded-lg green-gradient text-white text-sm font-bold flex items-center gap-1"><Plus size={14}/>Expense</button></div>
    <div className="grid grid-cols-2 gap-3 mb-6">
      <div className="glass rounded-xl p-4 text-center"><p className="text-xs text-gray-400 mb-1">Money Health</p><p className="text-3xl font-black" style={{color:scoreColor}}>{score}</p><p className="text-[10px] text-gray-500">/100</p></div>
      <div className="glass rounded-xl p-4 text-center"><p className="text-xs text-gray-400 mb-1">Spent This Month</p><p className="text-2xl font-black tabular" style={{color:"#22C55E"}}>${monthSpend.toFixed(0)}</p>{profile&&<p className="text-[10px] text-gray-500">of ${profile.income}/mo</p>}</div>
    </div>
    {showAdd&&<motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} className="glass rounded-xl p-4 mb-4 space-y-3">
      <input type="number" step="0.01" value={amt||""} onChange={e=>setAmt(parseFloat(e.target.value)||0)} placeholder="Amount" className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-[#334155] text-sm tabular focus:outline-none focus:border-[#22C55E]"/>
      <div className="flex flex-wrap gap-1">{CATS.map(c=>(<button key={c} onClick={()=>setCat(c)} className={`px-2 py-0.5 rounded-lg text-[10px] ${cat===c?"green-gradient text-white":"glass text-gray-400"}`}>{c}</button>))}</div>
      <input value={note} onChange={e=>setNote(e.target.value)} placeholder="Note (optional)" className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#22C55E]"/>
      <div className="flex gap-2"><button onClick={()=>setShowAdd(false)} className="flex-1 py-2 rounded-lg glass text-sm">Cancel</button><button onClick={addExp} disabled={!amt} className="flex-1 py-2 rounded-lg green-gradient text-white text-sm font-bold disabled:opacity-30">Add</button></div>
    </motion.div>}
    {Object.keys(cats).length>0&&<div className="glass rounded-xl p-4 mb-4"><p className="text-xs text-gray-400 uppercase tracking-wider mb-3">Spending by Category</p>{Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([c,t])=>(<div key={c} className="flex items-center justify-between mb-2"><span className="text-sm">{c}</span><span className="text-sm font-bold tabular" style={{color:"#22C55E"}}>${t.toFixed(0)}</span></div>))}</div>}
    <div className="grid grid-cols-3 gap-3">
      <Link href="/spending" className="glass rounded-xl p-3 text-center hover:border-[#22C55E30] transition-all"><DollarSign size={16} style={{color:"#22C55E"}} className="mx-auto mb-1"/><p className="text-xs font-bold">Spending</p></Link>
      <Link href="/goals" className="glass rounded-xl p-3 text-center hover:border-[#8B5CF630] transition-all"><Target size={16} style={{color:"#8B5CF6"}} className="mx-auto mb-1"/><p className="text-xs font-bold">Goals</p></Link>
      <Link href="/ask" className="glass rounded-xl p-3 text-center hover:border-[#22C55E30] transition-all"><TrendingUp size={16} style={{color:"#22C55E"}} className="mx-auto mb-1"/><p className="text-xs font-bold">Ask</p></Link>
    </div>
  </div></div>);
}

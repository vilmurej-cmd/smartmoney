"use client";import { ArrowRight } from "lucide-react";import { useRouter } from "next/navigation";import { useState } from "react";import { saveProfile } from "@/lib/store";
const stresses=["Too much debt","Not saving enough","Don't understand investing","Paycheck to paycheck","Want to buy a home","Student loans","Just want to be better"];
const goals=["Emergency fund","Pay off debt","Save for a trip","Start investing","Buy a house","Stop stressing"];
export default function SetupPage(){
  const router=useRouter();const[income,setIncome]=useState(4000);const[stress,setStress]=useState("");const[savings,setSavings]=useState("Under $1,000");const[goal,setGoal]=useState("");
  const save=()=>{saveProfile({income,stress,savings,goal});router.push("/dashboard")};
  return(<div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-4"><div className="max-w-sm w-full space-y-5">
    <div className="text-center"><h1 className="text-2xl font-black mb-1">Let&apos;s Get to Know Your Money</h1><p className="text-gray-400 text-sm">No judgment, ever.</p></div>
    <div><p className="text-xs text-gray-400 mb-1">Monthly income (approx)</p><input type="number" value={income} onChange={e=>setIncome(parseInt(e.target.value)||0)} className="w-full px-4 py-2.5 rounded-xl bg-[#1E293B] border border-[#334155] text-sm tabular focus:outline-none focus:border-[#22C55E]"/></div>
    <div><p className="text-xs text-gray-400 mb-1">Biggest financial stress</p><div className="flex flex-wrap gap-1.5">{stresses.map(s=>(<button key={s} onClick={()=>setStress(s)} className={`px-2.5 py-1 rounded-lg text-[10px] font-medium ${stress===s?"green-gradient text-white":"glass text-gray-400"}`}>{s}</button>))}</div></div>
    <div><p className="text-xs text-gray-400 mb-1">Current savings</p><div className="flex flex-wrap gap-1.5">{["$0","Under $1,000","$1K-$5K","$5K-$25K","$25K+"].map(s=>(<button key={s} onClick={()=>setSavings(s)} className={`px-2.5 py-1 rounded-lg text-[10px] font-medium ${savings===s?"green-gradient text-white":"glass text-gray-400"}`}>{s}</button>))}</div></div>
    <div><p className="text-xs text-gray-400 mb-1">Main goal</p><div className="flex flex-wrap gap-1.5">{goals.map(g=>(<button key={g} onClick={()=>setGoal(g)} className={`px-2.5 py-1 rounded-lg text-[10px] font-medium ${goal===g?"green-gradient text-white":"glass text-gray-400"}`}>{g}</button>))}</div></div>
    <button onClick={save} disabled={!stress||!goal} className="w-full py-3.5 rounded-xl green-gradient text-white font-bold text-lg disabled:opacity-30 flex items-center justify-center gap-2">See My Plan <ArrowRight size={20}/></button>
  </div></div>);
}

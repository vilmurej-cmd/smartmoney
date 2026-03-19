"use client";import { ArrowLeft, BookOpen } from "lucide-react";import Link from "next/link";
const topics=[{title:"What's a 401k?",desc:"And should you care? (Yes.)"},{title:"Credit Scores Explained",desc:"Like you're 5."},{title:"Start Investing with $50",desc:"It's easier than you think."},{title:"Emergency Fund 101",desc:"How much and where to keep it."},{title:"Debt Snowball vs Avalanche",desc:"Which strategy wins?"},{title:"Roth IRA vs Traditional",desc:"Actually understandable."}];
export default function LearnPage(){return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Dashboard</Link>
  <h1 className="text-2xl font-black mb-6">Learn</h1>
  <div className="space-y-3">{topics.map(t=>(<div key={t.title} className="glass rounded-xl p-4 hover:border-[#22C55E20] transition-all cursor-pointer">
    <div className="flex items-center gap-3"><BookOpen size={16} style={{color:"#22C55E"}}/><div><p className="font-bold text-sm">{t.title}</p><p className="text-xs text-gray-500">{t.desc}</p></div></div>
  </div>))}</div>
  <p className="text-xs text-gray-600 text-center mt-6">More lessons coming with Pro.</p>
</div></div>);}

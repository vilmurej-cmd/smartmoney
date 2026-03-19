"use client";import { ArrowLeft } from "lucide-react";import Link from "next/link";import { useEffect, useState } from "react";import { getExpenses, type Expense } from "@/lib/store";
export default function SpendingPage(){
  const[expenses,setExpenses]=useState<Expense[]>([]);useEffect(()=>{setExpenses(getExpenses())},[]);
  return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Dashboard</Link>
    <h1 className="text-2xl font-black mb-6">Spending</h1>
    {expenses.length===0?<p className="text-gray-500 text-center py-12">No expenses logged yet.</p>:
    <div className="space-y-2">{expenses.map(e=>(<div key={e.id} className="glass rounded-xl p-3 flex items-center justify-between">
      <div><p className="text-sm font-medium">{e.note||e.category}</p><p className="text-xs text-gray-500">{new Date(e.date).toLocaleDateString()} · {e.category}</p></div>
      <span className="font-bold tabular" style={{color:"#22C55E"}}>${e.amount.toFixed(2)}</span>
    </div>))}</div>}
  </div></div>);
}

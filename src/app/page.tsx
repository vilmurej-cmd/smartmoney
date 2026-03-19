"use client";import { motion } from "framer-motion";import { ArrowRight, DollarSign, TrendingUp } from "lucide-react";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#0F172A]">
  <section className="relative min-h-screen flex flex-col items-center justify-center px-4">
    <div className="absolute inset-0"><div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full blur-[120px]" style={{backgroundColor:"rgba(34,197,94,0.06)"}}/></div>
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="relative z-10 text-center max-w-lg">
      <motion.div className="w-20 h-20 rounded-2xl green-gradient flex items-center justify-center mx-auto mb-8" whileHover={{scale:1.05}}><DollarSign size={36} className="text-white"/></motion.div>
      <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4"><span className="green-text">SMART</span> MONEY</h1>
      <p className="text-xl text-gray-400 mb-3">The financial coach who actually explains things.</p>
      <p className="text-sm text-gray-500 mb-10">Not a budgeting spreadsheet. A coach.</p>
      <Link href="/setup" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl green-gradient text-white font-bold text-lg hover:opacity-90 transition-all group">Start My Plan <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
    </motion.div>
  </section>
  <section className="py-20 px-4 text-center"><p className="text-gray-400 max-w-md mx-auto">Budgeting apps show you where money went. Smart Money shows you where it should go.</p></section>
  <footer className="border-t border-[#1E293B] py-8 px-4 text-center"><p className="text-xs text-gray-500">A <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#22C55E] transition-colors">Vilmure Ventures</a> App</p>
    <div className="flex items-center justify-center gap-4 mt-3"><Link href="/dashboard" className="text-xs text-gray-500 hover:text-white">Dashboard</Link><Link href="/ask" className="text-xs text-gray-500 hover:text-white">Ask</Link><Link href="/learn" className="text-xs text-gray-500 hover:text-white">Learn</Link></div></footer>
</div>);}

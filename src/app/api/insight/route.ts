import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{spending_data,income,goal}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:400,response_format:{type:"json_object"},
      messages:[{role:"system",content:`You are Smart Money — warm, knowledgeable, non-judgmental financial coach for young adults. Plain English. Never condescend. SPECIFIC advice tied to their numbers. Income: $${income}/mo. Goal: ${goal}. Return JSON: {"insight":"one specific money tip based on their data","action":"one thing to do today","encouragement":"one sentence"}`},
        {role:"user",content:`My spending breakdown: ${JSON.stringify(spending_data)}`}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={insight:"Track every dollar for a week. Awareness is the first step.",action:"Download your bank statement and highlight your 3 biggest expenses.",encouragement:"You're already ahead of most people just by paying attention."}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({insight:"Start by knowing where your money goes.",action:"Write down every purchase today.",encouragement:"Financial awareness is financial power."});}
}

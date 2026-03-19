import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{question}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:600,response_format:{type:"json_object"},
      messages:[{role:"system",content:`You are Smart Money — a warm financial coach for young adults. Plain English. No jargon without explaining it. Never condescending. Always encouraging. Not a financial advisor — always include disclaimer. Return JSON: {"answer":"2-3 paragraphs","action_step":"one concrete thing","disclaimer":"brief professional advice caveat"}`},
        {role:"user",content:question}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={answer:"Great question. Let me break it down simply...",action_step:"Start with one small step today.",disclaimer:"I'm an AI coach, not a financial advisor."}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({answer:"Let me think about that...",action_step:"Try again.",disclaimer:"I'm an AI coach."});}
}

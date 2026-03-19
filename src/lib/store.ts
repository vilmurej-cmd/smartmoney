"use client";
export interface Expense{id:string;amount:number;category:string;note:string;date:string}
export interface Goal{id:string;name:string;target:number;current:number;monthly:number}
const CATS=["Housing","Food","Transport","Shopping","Entertainment","Health","Subscriptions","Debt","Savings","Other"];
export { CATS };
export function getProfile():{income:number;stress:string;savings:string;goal:string}|null{if(typeof window==="undefined")return null;try{return JSON.parse(localStorage.getItem("sm_profile")||"null")}catch{return null}}
export function saveProfile(p:{income:number;stress:string;savings:string;goal:string}){if(typeof window!=="undefined")localStorage.setItem("sm_profile",JSON.stringify(p))}
export function getExpenses():Expense[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("sm_expenses")||"[]")}catch{return[]}}
export function addExpense(e:Expense){if(typeof window==="undefined")return;const es=getExpenses();es.unshift(e);localStorage.setItem("sm_expenses",JSON.stringify(es.slice(0,500)))}
export function getGoals():Goal[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("sm_goals")||"[]")}catch{return[]}}
export function saveGoals(g:Goal[]){if(typeof window!=="undefined")localStorage.setItem("sm_goals",JSON.stringify(g))}
export function addGoal(g:Goal){const gs=getGoals();gs.push(g);saveGoals(gs)}
export function getMonthlySpending():number{const now=new Date();return getExpenses().filter(e=>{const d=new Date(e.date);return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear()}).reduce((a,e)=>a+e.amount,0)}
export function getCatSpending():Record<string,number>{const es=getExpenses();const t:Record<string,number>={};es.forEach(e=>{t[e.category]=(t[e.category]||0)+e.amount});return t}
export function getHealthScore():number{const p=getProfile();if(!p)return 40;const spending=getMonthlySpending();const ratio=p.income>0?spending/p.income:1;let score=50;if(ratio<0.7)score+=20;else if(ratio<0.9)score+=10;if(getGoals().length>0)score+=10;if(getExpenses().length>10)score+=10;return Math.min(100,Math.max(10,score))}
export function getDailyCount():number{if(typeof window==="undefined")return 0;return parseInt(localStorage.getItem(`sm_${new Date().toDateString()}`)||"0")}
export function incrementDaily(){if(typeof window==="undefined")return;localStorage.setItem(`sm_${new Date().toDateString()}`,String(getDailyCount()+1))}

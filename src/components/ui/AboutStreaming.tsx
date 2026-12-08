"use client";
import { useEffect } from "react";
export default function AboutStreaming(){
 useEffect(()=>{
  const root=document.getElementById("about"); if(!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const nodes=Array.from(root.querySelectorAll("p")).filter(p=>(p.textContent?.trim().length??0)>180);
  if(!nodes.length)return;
  const overlays:HTMLElement[]=[]; let timer=0; let started=false;
  const obs=new IntersectionObserver(entries=>{if(started||!entries.some(e=>e.isIntersecting))return;started=true;obs.disconnect();
   const items=nodes.map(p=>{const text=p.textContent??"";const original=p.style.color;const pos=p.style.position; p.style.color="transparent";p.style.position="relative";const span=document.createElement("span");span.setAttribute("aria-hidden","true");span.style.cssText="position:absolute;inset:0;color:var(--stream-color);pointer-events:none";span.style.setProperty("--stream-color",getComputedStyle(p.parentElement??p).color);p.appendChild(span);overlays.push(span);return {p,text,span,original,pos};});
   let count=0;const total=items.reduce((n,x)=>n+x.text.length,0);const step=Math.max(6,Math.ceil(total/125));
   const finish=()=>{items.forEach(x=>{x.span.remove();x.p.style.color=x.original;x.p.style.position=x.pos;});};
   timer=window.setInterval(()=>{count+=step;let remaining=count;for(const x of items){x.span.textContent=x.text.slice(0,Math.max(0,remaining));remaining-=x.text.length;}if(count>=total){clearInterval(timer);finish();}},32);
   cleanup=finish;
  },{threshold:0.12}); let cleanup=()=>{};obs.observe(root);return()=>{obs.disconnect();clearInterval(timer);cleanup();overlays.forEach(x=>x.remove());};
 },[]);return null;
}

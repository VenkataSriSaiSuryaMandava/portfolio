"use client";

import AgentMarkdown from "./AgentMarkdown";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState,useEffect,useRef, type FormEvent } from "react";
import { FiMinus,FiX,FiMaximize2,FiMinimize2,FiArrowUp,FiArrowUpRight } from "react-icons/fi";
type Message={role:"user"|"assistant";text:string};
const questions=["Tell me about Surya.","Summarize his professional experience.","What are his strongest projects?","What are his technical strengths?","What are his limitations as a candidate?","Tell me about his education and research."];

export default function PortfolioBot(){
 const [open,setOpen]=useState(false),[expanded,setExpanded]=useState(false),[messages,setMessages]=useState<Message[]>([]),[input,setInput]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const [mousePos,setMousePos]=useState({x:0,y:0}); const reduce=useReducedMotion();const scroll=useRef<HTMLDivElement>(null);const active=useRef<AbortController|null>(null);const generation=useRef(0);
 useEffect(()=>{if(reduce)return;const move=(e:MouseEvent)=>{const x=e.clientX-window.innerWidth/2,y=e.clientY-window.innerHeight/2,a=Math.atan2(y,x),d=Math.min(Math.hypot(x,y)/60,2.5);setMousePos({x:Math.cos(a)*d,y:Math.sin(a)*d});};window.addEventListener("mousemove",move);return()=>window.removeEventListener("mousemove",move);},[reduce]);
 useEffect(()=>{if(scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight;},[messages,open,busy]);
 useEffect(()=>()=>active.current?.abort(),[]);
 function close(){generation.current++;active.current?.abort();active.current=null;setBusy(false);setOpen(false);setExpanded(false);setMessages([]);setError("");setInput("");}
 async function send(question:string){const text=question.trim();if(!text||text.length>2000||active.current)return;const id=++generation.current;const next:Message[]=[...messages.filter(m=>m.text.trim()),{role:"user",text}];const ac=new AbortController();active.current=ac;setMessages([...next,{role:"assistant",text:""}]);setInput("");setBusy(true);setError("");try{const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:next.slice(-12)}),signal:ac.signal});if(!res.ok){const data=await res.json().catch(()=>({}));throw new Error(data.message||"Unable to answer right now.");}if(!res.body)throw new Error("No response received.");const reader=res.body.getReader(),decoder=new TextDecoder();let reply="";while(true){const {done,value}=await reader.read();if(done)break;reply+=decoder.decode(value,{stream:true});if(id!==generation.current){await reader.cancel();return;}setMessages([...next,{role:"assistant",text:reply}]);}reply+=decoder.decode();if(id===generation.current)setMessages([...next,{role:"assistant",text:reply}]);}catch(e){if(id===generation.current&&!ac.signal.aborted){setError(e instanceof Error?e.message:"Please try again.");setMessages(old=>old.filter(m=>m.text.trim()));}}finally{if(id===generation.current){active.current=null;setBusy(false);}}}
 function submit(e:FormEvent){e.preventDefault();void send(input);}
 return <div className="fixed bottom-4 right-4 z-[100] flex flex-col items-end font-sans sm:bottom-8 sm:right-8">
 <AnimatePresence>{open&&<motion.section aria-label="Agent Sai portfolio assistant" initial={reduce?false:{opacity:0}} animate={{opacity:1}} exit={reduce?{opacity:0}:{opacity:0}} className={`mb-4 flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white text-gray-900 shadow-2xl dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100 w-[calc(100vw-2rem)] ${expanded?"sm:w-[680px]":"sm:w-[440px]"} h-[min(550px,max(0px,calc(100dvh_-_14rem)))] shrink-0`}>
 <header className="flex shrink-0 items-center gap-3 border-b border-gray-200 bg-gradient-to-r from-violet-50 to-sky-50 px-4 py-4 dark:border-gray-800 dark:from-violet-950/40 dark:to-slate-900"><span className="flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-full border border-cyan-400 bg-[#080f15]"><motion.span
    className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
    animate={reduce ? undefined : {
        x: mousePos.x,
        y: mousePos.y,
        scaleY: [1, 1, 0.1, 1]
    }}
    transition={{
        x: { type: "spring", stiffness: 100, damping: 12 },
        y: { type: "spring", stiffness: 100, damping: 12 },
        scaleY: {
            repeat: Infinity,
            duration: 4,
            times: [0, 0.94, 0.97, 1]
        }
    }}
/><motion.span
    className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
    animate={reduce ? undefined : {
        x: mousePos.x,
        y: mousePos.y,
        scaleY: [1, 1, 0.1, 1]
    }}
    transition={{
        x: { type: "spring", stiffness: 100, damping: 12 },
        y: { type: "spring", stiffness: 100, damping: 12 },
        scaleY: {
            repeat: Infinity,
            duration: 4,
            times: [0, 0.94, 0.97, 1]
        }
    }}
/></span><div className="min-w-0 flex-1"><h2 className="font-bold">Agent Sai</h2><p className="text-xs text-gray-600 dark:text-gray-400">Portfolio Assistant</p></div><button type="button" aria-label={expanded?"Restore chat size":"Expand chat"} onClick={()=>setExpanded(!expanded)} className="rounded-lg p-2 hover:bg-primary/10">{expanded?<FiMinimize2/>:<FiMaximize2/>}</button><button type="button" aria-label="Minimize chat" onClick={()=>setOpen(false)} className="rounded-lg p-2 hover:bg-primary/10"><FiMinus/></button><button type="button" aria-label="Close and clear conversation" onClick={close} className="rounded-lg p-2 hover:bg-primary/10"><FiX/></button></header>
 <div ref={scroll} className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5 min-h-0 overscroll-contain" aria-label="Conversation">
 {!messages.length?<><h3 className="text-xl font-bold">Hello! How can I help?</h3><p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">Explore Surya’s engineering work, experience, research and qualifications.</p><div className="grid grid-cols-2 gap-2">{questions.map(q=><button key={q} type="button" onClick={()=>void send(q)} className="flex items-start justify-between gap-2 rounded-xl border border-gray-200 p-3 text-left text-sm hover:border-primary dark:border-gray-800"><span>{q}</span><FiArrowUpRight className="shrink-0 text-primary"/></button>)}</div><div className="flex flex-wrap gap-3 text-sm text-primary"><a href="/resume.pdf" target="_blank" rel="noopener noreferrer">View resume ↗</a><a href="#contact" onClick={()=>setOpen(false)}>Contact Surya ↗</a></div></>:messages.map((m,i)=><div key={i} className={`flex ${m.role==="user"?"justify-end":"justify-start"}`}><div className={`min-w-0 max-w-full whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role==="user"?"max-w-[85%] bg-primary text-white":"w-full bg-gray-100/80 dark:bg-gray-900"}`}>
{m.role === "assistant"
    ? m.text
        ? <div className="whitespace-normal"><AgentMarkdown text={m.text} /></div>
        : <div className="flex items-center gap-1.5 py-2"
               aria-label="Thinking">
            {[0, 1, 2].map(i => (
                <motion.span
                    key={i}
                    className="h-2 w-2 rounded-full bg-primary"
                    animate={reduce ? undefined : {
                        opacity: [0.35, 1, 0.35]
                    }}
                    transition={{
                        duration: 0.9,
                        repeat: Infinity,
                        delay: i * 0.15
                    }}
                />
            ))}
          </div>
    : m.text
}
</div></div>)}
 {error&&<p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800 dark:bg-red-950 dark:text-red-200">{error}</p>}
 </div><form onSubmit={submit} className="shrink-0 border-t border-gray-200 p-3 dark:border-gray-800"><div className="flex items-end gap-2 rounded-xl border border-gray-200 p-2 dark:border-gray-700"><textarea aria-label="Ask about Surya" value={input} onChange={e=>setInput(e.target.value)} maxLength={2000} rows={2} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();void send(input);}}} placeholder="Ask about Surya…" className="min-w-0 flex-1 resize-none bg-transparent p-2 text-sm outline-none"/><button type="submit" disabled={busy||!input.trim()} aria-label="Send message" className="rounded-lg bg-primary p-3 text-white disabled:opacity-40"><FiArrowUp/></button></div><p className="mt-2 text-center text-[10px] text-gray-500 dark:text-gray-400">Responses are based on Surya’s public portfolio. Avoid sharing confidential information.</p></form>
 </motion.section>}</AnimatePresence>
      <motion.button
        aria-label={open ? "Minimize Agent Sai" : "Open Agent Sai"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-[1px] shadow-[0_0_40px_rgba(34,211,238,0.3)]"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0a0f12]">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#050708] border border-cyan-500/20 shadow-inner">
            <div className="absolute top-3.5 flex gap-2.5">
              {[0, 1].map((i) => (
                <motion.span
                  key={i}
                  animate={{
                    x: mousePos.x,
                    y: mousePos.y,
                    scaleY: [1, 1, 0, 1]
                  }}
                  transition={{
                    x: { type: "spring", damping: 12, stiffness: 100 },
                    scaleY: { repeat: Infinity, duration: 4, times: [0, 0.96, 0.98, 1], delay: i * 0.1 }
                  }}
                  className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]"
                />
              ))}
            </div>
            <motion.div animate={{ opacity: [0.2, 0.6, 0.2] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-3.5 h-1 w-4 rounded-full bg-cyan-500/40" />
          </div>
        </div>

        {!open && (
          <motion.span
            className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400 text-[10px] font-black text-gray-950 shadow-lg shadow-cyan-400/50"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            HI
          </motion.span>
        )}
      </motion.button>

 </div>;
}

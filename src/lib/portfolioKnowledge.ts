import * as data from "@/data/data";
import { certifications } from "@/data/certifications";
// Only explicitly selected, public content enters the model context. Never read environment files or arbitrary files.
export function portfolioKnowledge(){
 const publicData=data as unknown as Record<string,unknown>;
 const keys=["experiences","projects","skillCategories","education","publications","openSourceContributions","openSource","contributions"];
 return JSON.stringify({name:"Venkata Sri Sai Surya Mandava",professionalTitle:"AI & Software Engineer",location:"Fremont, California, United States",availability:"Open to Opportunities",resume:"/resume.pdf",certifications,...Object.fromEntries(keys.filter(k=>publicData[k]!==undefined).map(k=>[k,publicData[k]]))},(k,v)=>k==="icon"||k==="logo"||k==="credentialId"?undefined:v).slice(0,80000);
}

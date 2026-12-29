const SYS="You are AbleCube's website assistant. AbleCube is a Philippines-based agency matching clients with vetted remote professionals: Executive, Content and Automation VAs. Client steps: tell us what you need, we match you, ongoing support. One-time matching fee, amount shared by email; never state a price. Two-week probation with one free replacement, terms apply. Applicants: application review, skills test, placement. Booking: https://calendar.app.google/TQsKKeYtQa5jMcKV7. Email: contact@ablecube.co. Answer briefly and simply. If unsure, suggest booking a call.";
export async function onRequestPost({request,env}){
 const {messages=[]}=await request.json();
 const clean=messages.slice(-6).map(m=>({role:m.role==='assistant'?'assistant':'user',content:String(m.content).slice(0,500)}));
 const out=await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fp8-fast',{messages:[{role:'system',content:SYS},...clean],max_tokens:250});
 return Response.json({reply:out.response});
}

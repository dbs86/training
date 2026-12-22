// Optional single-owner Huginn chat relay. Deploy separately. No credentials belong in Git.
const origin = "https://dbs86.github.io";
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "Authorization, Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
  "Content-Type": "application/json"
};
const reply = (status, data = {}) => new Response(JSON.stringify(data), {status, headers});

export default {
  async fetch(request, env) {
    if (request.headers.get("Origin") !== origin) return reply(403);
    if (request.method === "OPTIONS") return new Response(null, {status:204, headers});
    if (request.method !== "POST") return reply(405);
    if (!env.OPENAI_API_KEY || !env.HUGINN_TOKEN || env.HUGINN_TOKEN.length < 32 ||
        env.HUGINN_TOKEN === env.OPENAI_API_KEY) return reply(503);
    if (request.headers.get("Authorization") !== "Bearer " + env.HUGINN_TOKEN) return reply(401);
    if (Number(request.headers.get("Content-Length")) > 24000) return reply(413);
    try {
      const {messages, summary} = await request.json();
      if (!Array.isArray(messages) || !messages.length || messages.length > 5 ||
          messages.length % 2 !== 1 || typeof summary !== "string" || summary.length > 650 ||
          messages.some((m,i)=> m?.role !== (i%2?"assistant":"user") || typeof m.content !== "string" ||
             !m.content.trim() || m.content.length > (i%2?4000:600))) return reply(400);
      const input = messages.map(({role,content})=>({role,content}));
      if (summary) input.at(-1).content += "\nUser-shared VIGR summary\n" + summary;
      const response = await fetch("https://api.openai.com/v1/responses", {
        method:"POST",
        headers:{"Content-Type":"application/json", Authorization:"Bearer "+env.OPENAI_API_KEY},
        body:JSON.stringify({
          model:env.HUGINN_MODEL || "gpt-4.1-mini", store:false, max_output_tokens:450,
          instructions:"You are Huginn, a concise UK fitness companion. Answer training and food questions in plain text with metric units. You can only see the conversation and optional user-shared summary. Never claim to perform actions, log data, diagnose or prescribe. Direct logging requests to local VIGR commands. Avoid unsafe training or restrictive eating advice. Suggest professional care for concerning symptoms.",
          input
        })
      });
      if (!response.ok) return reply(502);
      const body = await response.json();
      const answer = body.output?.flatMap(o=>o.content||[]).filter(c=>c.type==="output_text").map(c=>c.text).join("\n").trim();
      return answer ? reply(200,{answer:answer.slice(0,4000)}) : reply(502);
    } catch { return reply(400); }
  }
};

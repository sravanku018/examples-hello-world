import { serve } from "https://deno.land/std/http/server.ts";

Deno.serve(async (req: Request) => {
  if (req.method === "POST" && new URL(req.url).pathname === "/api/chat") {
    const { message } = await req.json();

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${Deno.env.get("GROQ_API_KEY")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: message }],
        max_tokens: 1000,
      }),
    });

    const data = await res.json();
    return new Response(
      JSON.stringify({ reply: data.choices[0].message.content }),
      { headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response("OK");
});

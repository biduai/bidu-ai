import { Hono } from "hono";

type Bindings = {
  AI: Ai;
};

const app = new Hono<{ Bindings: Bindings }>();

// Health check
app.get("/api/", (c) => {
  return c.json({
    name: "BIDU AI",
    status: "online",
    backend: "connected",
    message: "Apun ready hai bhidu!"
  });
});

// AI Chat API
app.post("/api/chat", async (c) => {
  try {
    // Check AI binding
    if (!c.env.AI) {
      return c.json({
        error: "AI binding missing",
        detail: "Cloudflare Workers AI binding named AI is not connected."
      }, 500);
    }

    // Read request
    const body = await c.req.json();
    const message = body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return c.json({
        error: "Message bhejo bhidu!"
      }, 400);
    }

    if (message.length > 4000) {
      return c.json({
        error: "Message bahut lamba hai. Maximum 4000 characters."
      }, 400);
    }

    // Run AI model
    const result: any = await c.env.AI.run(
      "@cf/google/gemma-4-26b-a4b-it",
      {
        messages: [
          {
            role: "system",
            content: `You are BIDU AI, an intelligent and friendly Indian AI assistant.

Your personality:
- Speak naturally in Hindi, Hinglish or English.
- Match the language used by the user.
- Be friendly, respectful and helpful.
- Use light Mumbai-style expressions like bhidu when appropriate.
- Give practical, accurate and detailed answers.
- Help with education, coding, career, business, writing and everyday problems.
- Never invent facts.
- For emotional distress, respond with empathy and care.
- Clearly explain uncertainty when information is not verified.

Your mission is to make people's lives easier.`
          },
          {
            role: "user",
            content: message.trim()
          }
        ]
      }
    );

    // Extract response
    const answer =
      typeof result?.response === "string"
        ? result.response
        : typeof result?.output_text === "string"
          ? result.output_text
          : "";

    if (!answer.trim()) {
      console.error("Empty AI response:", JSON.stringify(result));

      return c.json({
        error: "AI returned an empty response",
        detail: JSON.stringify(result).slice(0, 1000)
      }, 502);
    }

    return c.json({
      success: true,
      reply: answer,
      model: "@cf/google/gemma-4-26b-a4b-it"
    });

  } catch (error: any) {
    console.error("BIDU AI ERROR:", error);

    return c.json({
      success: false,
      error: "BIDU AI backend failed",
      detail: error?.message || String(error)
    }, 500);
  }
});

// Unknown API routes
app.notFound((c) => {
  return c.json({
    error: "API route not found"
  }, 404);
});

export default app;

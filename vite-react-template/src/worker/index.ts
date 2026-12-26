
import { Hono } from "hono";

type Bindings = {
  AI: Ai;
};

const app = new Hono<{ Bindings: Bindings }>();

app.get("/api/", (c) => {
  return c.json({
    name: "BIDU AI",
    status: "online",
    message: "Apun ready hai bhidu!"
  });
});

app.post("/api/chat", async (c) => {
  try {
    const body = await c.req.json();
    const message = body.message;

    if (typeof message !== "string" || !message.trim()) {
      return c.json({ error: "Message bhejo bhidu!" }, 400);
    }

    if (message.length > 4000) {
      return c.json({ error: "Message bahut lamba hai." }, 400);
    }

    const result = await c.env.AI.run(
      "@cf/google/gemma-4-26b-a4b-it",
      {
        messages: [
          {
            role: "system",
            content:
              "You are BIDU AI, a friendly, intelligent Indian AI assistant. Speak naturally in Hindi, Hinglish or English according to the user's language. Be helpful, accurate, respectful and conversational. You may use Mumbai tapori-style expressions lightly, but never sacrifice clarity."
          },
          {
            role: "user",
            content: message.trim()
          }
        ],
        chat_template_kwargs: {
          enable_thinking: false
        }
      }
    );

    const answer =
      typeof result === "object" && result !== null &&
      "response" in result
        ? result.response
        : "";

    return c.json({ reply: answer });
  } catch (error) {
    console.error("BIDU AI error:", error);
    return c.json(
      { error: "AI abhi busy hai bhidu. Thodi der baad try karo." },
      500
    );
  }
});

export default app;

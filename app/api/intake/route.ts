import { readFile } from "fs/promises";
import path from "path";
import Anthropic from "@anthropic-ai/sdk";

type Message = { role: "user" | "assistant"; text: string };

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages: Message[] = body.messages;
    const today: string = /^\d{4}-\d{2}-\d{2}$/.test(body.today)
      ? body.today
      : new Date().toISOString().slice(0, 10);

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      !messages.every(
        (m) => (m.role === "user" || m.role === "assistant") && typeof m.text === "string"
      )
    ) {
      return Response.json({ error: "Invalid conversation" }, { status: 400 });
    }

    const prompt = await readFile(path.join(process.cwd(), "prompts", "intake.md"), "utf8");
    const system = prompt.replaceAll("{{TODAY}}", today);

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const response = await client.messages.create({
      model: "claude-haiku-5-5",
      max_tokens: 300,
      thinking: { type: "disabled" },
      system,
      messages: messages.map((m) => ({ role: m.role, content: m.text })),
    });

    const reply = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("");

    if (!reply) {
      return Response.json({ error: "Empty reply" }, { status: 502 });
    }
    return Response.json({ reply });
  } catch (error) {
    console.error(error);
    if (error instanceof Anthropic.APIError) {
      return Response.json({ error: error.message }, { status: error.status ?? 500 });
    }
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}

import Anthropic from "@anthropic-ai/sdk";

export async function GET() {
  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const response = await client.messages.create({
      model: "claude-haiku-5-5",
      max_tokens: 50,
      thinking: { type: "disabled" },
      messages: [{ role: "user", content: 'Reply with exactly: "Hello from Claude"' }],
    });

    const reply = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("");

    return Response.json({ reply });
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      return Response.json(
        { error: error.message, status: error.status },
        { status: error.status ?? 500 }
      );
    }
    const message = error instanceof Error ? error.message : String(error);
    return Response.json({ error: message, status: 500 }, { status: 500 });
  }
}

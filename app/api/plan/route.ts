import { readFile } from "fs/promises";
import path from "path";
import Anthropic from "@anthropic-ai/sdk";
import { PHASES } from "../../plan/types";
import type { Plan, PlanPhase, PlanTask, Resource } from "../../plan/types";

type Message = { role: "user" | "assistant"; text: string };

const LABELS = ["Human only", "Human, then AI", "AI can help"];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isText = (value: unknown): value is string => typeof value === "string";

// Checks the model's reply against the output format in prompts/plan.md
function parsePlan(text: string): Plan | null {
  try {
    const json = text.trim().replace(/^```(?:json)?\s*/, "").replace(/\s*```$/, "");
    const plan = JSON.parse(json);
    const valid =
      isText(plan.title) && plan.title.trim() !== "" &&
      isText(plan.deadline) && DATE.test(plan.deadline) &&
      Array.isArray(plan.phases) && plan.phases.length === PHASES.length &&
      plan.phases.every((phase: PlanPhase, i: number) =>
        phase.name === PHASES[i] &&
        Array.isArray(phase.tasks) &&
        phase.tasks.every((task: PlanTask) =>
          isText(task.title) &&
          isText(task.date) && DATE.test(task.date) &&
          LABELS.includes(task.label) &&
          isText(task.hint) &&
          Array.isArray(task.resources) &&
          task.resources.every((r: Resource) => isText(r.type) && isText(r.title) && isText(r.content))
        )
      );
    return valid ? plan : null;
  } catch {
    return null;
  }
}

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

    const prompt = await readFile(path.join(process.cwd(), "prompts", "plan.md"), "utf8");
    const playbook = await readFile(path.join(process.cwd(), "prompts", "playbook.md"), "utf8");
    const system = prompt.replaceAll("{{TODAY}}", today);

    const conversation = messages
      .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.text}`)
      .join("\n\n");
    const content =
      `<intake_conversation>\n${conversation}\n</intake_conversation>\n\n` +
      `<playbook>\n${playbook}\n</playbook>`;

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    // One retry if the reply isn't a valid plan
    for (let attempt = 1; attempt <= 2; attempt++) {
      const response = await client.messages.create({
        model: "claude-sonnet-5-5",
        max_tokens: 8000,
        thinking: { type: "between_tools" },
        system,
        messages: [{ role: "user", content }],
      });

      if (response.stop_reason !== "refusal") {
        const text = response.content
          .filter((block) => block.type === "text")
          .map((block) => block.text)
          .join("");
        const plan = parsePlan(text);
        if (plan) return Response.json({ plan });
      }
      console.error(`Plan attempt ${attempt} was not a valid plan (stop_reason: ${response.stop_reason})`);
    }

    return Response.json({ error: "Invalid plan" }, { status: 502 });
  } catch (error) {
    console.error(error);
    if (error instanceof Anthropic.APIError) {
      return Response.json({ error: error.message }, { status: error.status ?? 500 });
    }
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}

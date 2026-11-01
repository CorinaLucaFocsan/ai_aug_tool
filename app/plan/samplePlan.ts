// TEMPORARY: sample plan built from prompts/playbook.md, used until plan generation exists.
import type { Plan } from "./types";

function addDays(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-CA");
}

export function samplePlan(): Plan {
  return {
    title: "Sample Project",
    deadline: addDays(10),
    phases: [
      {
        name: "Discover",
        start: addDays(0),
        end: addDays(1),
        note: null,
        tasks: [
          {
            title: "Review past projects for where your process broke down",
            date: addDays(0),
            label: "Human only",
            hint: "Draw on your conversation with the reflection bot",
            resources: [],
          },
          {
            title: "Brainstorm products with usability issues",
            date: addDays(0),
            label: "Human, then AI",
            hint: "Spend 15 minutes listing products you use and their issues. Keep usability problems; skip pricing or technical ones.",
            resources: [
              {
                type: "prompt",
                title: "AI brainstorm from your links",
                content:
                  "Here are links I collected to forums and subreddits where people complain about apps and websites: [PASTE LINKS]. Using only these sources, help me find direct usability complaints. Do not search for or cite any other sources. Also, ask me relevant questions to help expand my search. Ask me questions one at a time so we have a conversation.",
              },
            ],
          },
          {
            title: "Pick the most impactful idea",
            date: addDays(1),
            label: "Human, then AI",
            hint: "Have AI organize your ideas into a matrix scored on impact, feasibility and demoability, so you can choose.",
            resources: [
              {
                type: "prompt",
                title: "Idea scoring matrix",
                content:
                  "Help me organize the ideas below to satisfy the following project brief: [PROJECT BRIEF] Organize my ideas in a matrix and assign them scores based on the potential business impact for this redesign (how many people use this app and encounter this issue), as well as feasibility given the time constraints of this project and demoability. [PASTE IDEAS HERE]",
              },
            ],
          },
          {
            title: "Collect usability complaints from reviews and forums",
            date: addDays(1),
            label: "Human, then AI",
            hint: "Collect complaint links yourself; AI only scrapes and codes them. Skim the data first, then check AI's themes against your notes.",
            resources: [],
          },
          {
            title: "Plan and run user interviews",
            date: addDays(1),
            label: "Human, then AI",
            hint: "Interview 2–3 peers, or use AI synthetic users (they can be stereotypical). Draft 5 questions; follow the class flow for AI interviewers.",
            resources: [
              {
                type: "prompt",
                title: "Synthetic personas from your sources",
                content:
                  "You are a professional UX Research Lead. Using only the sources I provide below, identify complaints that people have about [PRODUCT]. Do not search for or cite any other sources. Based on these complaints, create a set of personas we can use to improve [PRODUCT]. Sources: [PASTE LINKS]",
              },
              {
                type: "prompt",
                title: "Interview script",
                content:
                  "You are an expert user researcher. Generate a user research interview script for [PRODUCT] users. I want the interview to be about 30 minutes long. Make sure to include questions where people describe their use and interactions with the software using grounded examples. Use these sources: https://www.nngroup.com/articles/user-interviews/ https://ixdf.org/literature/article/how-to-conduct-user-interviews",
              },
            ],
          },
        ],
      },
      {
        name: "Define",
        start: addDays(2),
        end: addDays(3),
        note: null,
        tasks: [
          {
            title: "Write your top 3–5 research takeaways",
            date: addDays(2),
            label: "Human only",
            hint: "Before using AI, write your top 3–5 takeaways from your research.",
            resources: [],
          },
          {
            title: "Write a need statement",
            date: addDays(2),
            label: "Human, then AI",
            hint: "Cover user, need, goal and measurement. Write it yourself; use AI only to refine the wording.",
            resources: [
              {
                type: "link",
                title: "User Need Statements",
                content: "https://www.nngroup.com/articles/user-need-statements/",
              },
            ],
          },
          {
            title: "Generate requirements with AI",
            date: addDays(3),
            label: "AI can help",
            hint: "Give AI your need statement, research summary and priorities. Expect overgeneration and cut what's out of scope.",
            resources: [],
          },
        ],
      },
      {
        name: "Develop",
        start: addDays(4),
        end: addDays(6),
        note: null,
        tasks: [
          {
            title: "List your 3 main changes, then generate specs",
            date: addDays(4),
            label: "Human, then AI",
            hint: "Write your 3 main changes or innovations first, so you know where to trim when AI overgenerates specs.",
            resources: [],
          },
          {
            title: "Generate a PRD with AI",
            date: addDays(5),
            label: "AI can help",
            hint: "Review the PRD closely and cut features or text that exceed your project's scope.",
            resources: [],
          },
          {
            title: "Sketch screens, then have AI translate them",
            date: addDays(6),
            label: "Human, then AI",
            hint: "Sketch every screen on paper first, then use the sketch-to-UI skill to turn them into digital designs.",
            resources: [],
          },
        ],
      },
      {
        name: "Deliver",
        start: addDays(7),
        end: addDays(10),
        note: null,
        tasks: [
          {
            title: "Set up your tools and a cost tracker",
            date: addDays(7),
            label: "Human, then AI",
            hint: "Check your logins, API key and setup commands. Then have Claude add a token cost tracker and test it locally.",
            resources: [],
          },
          {
            title: "Get an AI critique of a key flow",
            date: addDays(7),
            label: "AI can help",
            hint: "Have AI critique one flow using usability heuristics.",
            resources: [
              {
                type: "prompt",
                title: "Heuristic flow critique",
                content:
                  "You are an expert Interaction Designer. Critique the following flow attached showing how to get from [FLOW]. Use usability heuristics to inform your critique.",
              },
            ],
          },
          {
            title: "Prepare for critique and iterate",
            date: addDays(8),
            label: "Human only",
            hint: "Pick the top 3 things you want feedback on. Note the critique, turn it into an iteration plan, then iterate.",
            resources: [],
          },
          {
            title: "Record your prototype and process videos",
            date: addDays(9),
            label: "Human only",
            hint: "Make sure to highlight the main goal of the design and 2-3 major design decisions.",
            resources: [],
          },
        ],
      },
    ],
  };
}

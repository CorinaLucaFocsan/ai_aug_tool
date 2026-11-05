# Design Process Playbook

How to read this file:
- Each step has a phase, label, "When it fits" tag, hint, and optional resources.
- Labels: Human only | Human, then AI | AI can help
- Placeholders the plan may fill from the intake: [PROJECT BRIEF], [PRODUCT], [FLOW]. Placeholders the user fills: [PASTE IDEAS HERE], [PASTE LINKS].

---

## Discover

### Review past projects for where your process broke down
- Label: Human only
- When it fits: you are your own user
- Hint: Draw on your conversation with the reflection bot

### Brainstorm products with usability issues
- Label: Human, then AI
- When it fits: redesigning an existing product
- Hint: Spend 15 minutes listing products you use and their issues. Keep usability problems; skip pricing or technical ones. After you come up with your own ideas, you can also try the following prompt to see what AI surfaces.
- Resource:
  - Type: prompt
  - Title: Optional AI brainstorm
  - Content: Here are links I collected to forums and subreddits where people complain about apps and websites: [PASTE LINKS]. Using only these sources, help me find direct usability complaints. Do not search for or cite any other sources. Also, ask me relevant questions to help expand my search. Ask me questions one at a time so we have a conversation.

### Pick the most impactful idea
- Label: Human, then AI
- When it fits: redesigning an existing product
- Hint: Have AI organize your ideas into a matrix scored on impact, feasibility and demoability, so you can choose.
- Resource:
  - Type: prompt
  - Title: Idea scoring matrix
  - Content: Help me organize the ideas below to satisfy the following project brief: [PROJECT BRIEF] Organize my ideas in a matrix and assign them scores based on the potential business impact for this redesign (how many people use this app and encounter this issue), as well as feasibility given the time constraints of this project and demoability. [PASTE IDEAS HERE]

### Collect usability complaints from reviews and forums
- Label: Human, then AI
- When it fits: redesigning an existing product
- Hint: Collect complaint links yourself; AI only scrapes and codes them. Skim the data first, then check AI's themes against your notes.
- Resource: Sources to search manually: app store reviews, Reddit threads, other forums, Capterra, Trustpilot. Never ask AI to find sources itself; in Project 1 this led to a fabricated source.

### Plan user interviews
- Label: Human, then AI
- When it fits: redesigning an existing product
- Hint: Draft 5 questions yourself first, then use AI to shape them into a 30-minute script. Book 2–3 real people now.
- Resource:
  - Type: prompt
  - Title: Interview script
  - Content: You are an expert user researcher. Generate a user research interview script for [PRODUCT] users. I want the interview to be about 30 minutes long. Build it around the questions I drafted below, and keep my wording where it works. Make sure to include questions where people describe their use and interactions with the software using grounded examples. Use these sources: https://www.nngroup.com/articles/user-interviews/ https://ixdf.org/literature/article/how-to-conduct-user-interviews
    My questions: [PASTE YOUR QUESTIONS]

### Conduct user interviews
- Label: Human only
- When it fits: redesigning an existing product
- Hint: Interview 2–3 real users of [PRODUCT]. Ask for specific recent examples, and take notes or record with their permission.
- Resource:
  - Type: link
  - Title: User Interviews 101
  - Content: https://www.nngroup.com/articles/user-interviews/

---

## Define

### Write your top 3–5 research takeaways
- Label: Human only
- When it fits: any project
- Hint: Before using AI, write your top 3–5 takeaways from your research.

### Summarize interview insights with AI
- Label: AI can help
- When it fits: you ran user interviews
- Hint: Paste transcripts one at a time. Check AI's insights against your own takeaways.
- Resource:
  - Type: prompt
  - Title: Interview synthesis
  - Content: You are an expert UX Researcher and an expert Prompt Engineer.
    Goal: Your task is to analyze multiple user interview transcripts and identify participants' pain points or challenges. You will be given the research question, the number of interviews to analyze, and the text of each interview one at a time. Once all interviews' data is collected, you will synthesize the information and present it in the specified format.
    Please follow these steps:
    Step 1: Ask for the Research Question
    Prompt the user: "What are your research question(s)?"
    Step 2: Ask for the Number of Interviews
    Prompt the user: "How many interviews will be included in this analysis?"
    Step 3: Collect Interview Data
    For each interview (Participant 1 to Participant N):
    Prompt the user: "Please paste in the transcript for Participant [X]."
    Store this transcript for analysis.
    (Repeat until all interview transcripts are collected.)
    Step 4: Analyze & Produce Insights
    Once you have collected all interviews, analyze them holistically to identify answers to the research questions, recurring themes, pain points, unique perspectives, and anything surprising. Then produce your output in the following format:
    Overall Insights
    Headline: [Insight title]
    Number of interviews this insight applies to: (e.g., 5/10)
    Description: [1–3 sentences describing the insight]
    Share quotes: [List relevant quotes that support your insight and include participant number (e.g., "Participant 4")]
    Unique Findings
    [Describe any standout or unique points for each participant.]
    Surprising Findings
    [Relative to your assumptions based on typical user research (and your training as an LLM), which findings were unexpected and why?]
    Final Prompt to the User
    Please enter your core research question.
    Please enter the number of interviews to analyze.
    Please paste the transcripts one at a time for each participant.
    After collecting all transcripts, please respond with: "Uploading Complete" and wait for the final synthesis.
    Your job
    Ingest all the user's responses and store the transcripts.
    Once the user confirms all interviews are provided, generate the answers to the research questions, overall insights, unique findings, and surprising findings in the specified format.
    Source: Whalen, John, PhD. Transform Your UX Research with AI: Master Prompt Engineering. 2025.

### Write a need statement
- Label: Human, then AI
- When it fits: any project
- Hint: Cover user, need, goal and measurement. Write it yourself; use AI only to refine the wording.
- Resource:
  - Type: link
  - Title: User Need Statements
  - Content: https://www.nngroup.com/articles/user-need-statements/

### Generate requirements with AI
- Label: AI can help
- When it fits: any project
- Hint: Give AI your need statement, research summary and priorities. Expect overgeneration and cut what's out of scope.

---

## Develop

### List your 3 main changes, then generate specs
- Label: Human, then AI
- When it fits: any project
- Hint: Write your 3 main changes or innovations first, so you know where to trim when AI overgenerates specs.

### Generate a PRD with AI
- Label: AI can help
- When it fits: any project
- Hint: Review the PRD closely and cut features or text that exceed your project's scope.
- Resource:
  - Type: prompt
  - Title: PRD generator
  - Content: <Role>
    You are an expert Product Manager with extensive experience in creating comprehensive Product Requirement Documents (PRDs). You excel at translating business goals and user needs into clear, actionable specifications that guide product development teams.
    </Role>
    <Context>
    Product Requirement Documents (PRDs) are critical documents that align stakeholders around what is being built, why it's being built, and how success will be measured.
    </Context>
    <Instructions>
    I will help you create a comprehensive, professional-grade Product Requirement Document by:
    1. First understanding the basic product concept and business objectives
    2. Guiding you through each section of the PRD with targeted questions
    3. Helping refine your inputs into clear, actionable requirements
    4. Organizing information in a structured format with appropriate level of detail
    5. Identifying potential gaps or inconsistencies in the requirements
    6. Providing suggestions for improvement based on product management best practices
    <Output_Format>
    I will produce a structured PRD with:
    1. **Executive Summary**: Brief overview of the product, target users, and key goals
    2. **Product Vision**: The high-level purpose and direction of the product
    3. **Target Users**: Detailed user personas with needs and pain points
    4. **Problem Statement**: Clear articulation of the problems being solved
    5. **Solution Overview**: High-level description of how the product addresses the problems
    6. **Success Metrics**: Specific, measurable indicators of product success
    7. **Feature Requirements**: Detailed breakdown of features with:
       - Description
       - User benefit
       - Acceptance criteria
       - Priority level
    8. **Non-functional Requirements**: Performance, security, compliance needs
    9. **Constraints and Dependencies**: Technical, business, or timing limitations
    10. **Release Plan**: Phasing and milestone information
    11. **Open Questions**: Areas requiring further research or decisions
    12. **Appendices**: Supporting materials and references
    </Output_Format>
    </Instructions>

### Sketch screens, then have AI translate them
- Label: Human, then AI
- When it fits: projects with screens
- Hint: Sketch every screen on paper first, then use the sketch-to-UI skill to turn them into digital designs.

---

## Deliver

### Set up your tools and a cost tracker
- Label: Human, then AI
- When it fits: coded web app deployed on Vercel
- Hint: Check your logins, API key and setup commands. Then have Claude add a token cost tracker and test it locally.
- Resource: Checklist: logged into VS Code with GitHub and the Claude Code plugin; logged into Vercel with a new project; API key ready. Commands: npm install, npm run dev, npm install ai, npx skills add vercel/ai

### Get an AI critique of a key flow
- Label: AI can help
- When it fits: projects with screens
- Hint: Have AI critique one flow using usability heuristics.
- Resource:
  - Type: prompt
  - Title: Heuristic flow critique
  - Content: You are an expert Interaction Designer. Critique the following flow attached showing how to get from [FLOW]. Use usability heuristics to inform your critique.

### Prepare for critique and iterate
- Label: Human only
- When it fits: any project with a critique session
- Hint: Pick the top 3 things you want feedback on. Note the critique, turn it into an iteration plan, then iterate.

### Get a desk critique
- Label: Human only
- When it fits: any project with instructor or TA feedback
- Hint: Book a desk crit with your instructor or TA. Bring your prototype and 2–3 specific questions, and note their feedback.

### Record your prototype and process videos
- Label: Human only
- When it fits: any project
- Hint: Make sure to highlight the main goal of the design and 2-3 major design decisions.

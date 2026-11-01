# Process Log

## Day 4.1 | Deliver | Project instructions and two skills set up

**Start:** The Next.js project had only a one-line CLAUDE.md importing AGENTS.md, with no skills or process log.

- Required Claude to show the full content of every file for approval before creating it, so I could double check it. [Me]
- Required my rules to be used exactly as written, with nothing added, removed, or reworded, to make sure there is no drift or overgenerating. [Me]
- Kept the `@AGENTS.md` import at the top of CLAUDE.md; no particular reason given. [AI suggestion → accepted]

**End:** CLAUDE.md, the sketch-to-ui and process-logger skills, and PROCESS_LOG.md are in place, and both skills are active.

## Day 4.2 | Deliver | Intake chat UI built

**Start:** The project was set up with prompts and a playbook, but had no tested API connection and no app screens.

- Tested the API with a temporary route, then deleted it, to make sure the setup works. [Me]
- Kept the microphone button as a non-working placeholder, since I worry mic and speech-to-text are out of scope for now. [Me]
- Built the intake UI before connecting it to the API, for easier debugging. [Me]

**End:** The intake screen matches the sketch, and sent messages appear as right-aligned bubbles with the input at the bottom; send is not yet connected to the API.

## Day 4.3 | Deliver | Plan tracker built

**Start:** The intake chat had no API connection, and there was no plan tracker.

- Gave playbook resources a type, title, and content, so each displays differently: links as hyperlinks, prompts in a copyable box. [Me]
- Made locked phases fully interactive, so learners see what is ahead to support self-regulation and planning. [Me]
- Built the tracker on sample data first, to test and debug before adding plan generation. [Me]

**End:** The intake chat calls the API, and the tracker at /plan/sample runs on sample data saved per project.

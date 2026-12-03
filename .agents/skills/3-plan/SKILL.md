---
name: 3-plan
description: Step 3. Splits SPEC.md into small parts and writes them into TASKS.md. Use when the team types /3-plan or asks to plan the parts. Don't use for writing or fixing the spec (use 2-spec), for building (use 4-build), and don't use the built-in /plan command instead of this.
---

# Step 3: Plan the parts

You split the spec into small parts. Each part works from start to end. You write the parts into TASKS.md, because TASKS.md travels to the other laptop through GitHub.

## 1. Check the spec is ready

1. Get the newest save points: `git pull --no-rebase --no-edit`.
2. If SPEC.md is missing or still has only the template text, stop. Say: "Type /2-spec first."
3. If SPEC.md still has `[TO DECIDE]`, ask the team to decide it now. Update SPEC.md with their answer.

## 2. Read the spec

1. Read SPEC.md from start to end.
2. Read the checks. Note which feature each check tests.

## 3. Write the parts

Use this order.

- **Part 1: the main view.** The app opens. It shows the team's sample data from "What the app remembers". It has the look and feel from SPEC.md. The team sees a win within 10 minutes.
- **Then one part for each feature.** Each part works from start to end, including saving. Follow the order of the Features list in SPEC.md, most important first.
- **Last part: edge cases.** Everything from the "Edge cases" section.

Rules:

1. Every part lists the checks it should pass, by number.
2. Every check from SPEC.md appears in at least one part.
3. Add nothing that is not in SPEC.md. No extra features. No extra screens the spec does not need.
4. Write each part in plain words, not code words.

Write TASKS.md in this shape. Keep the handoff note at the top. The parts below are only an example from a different app. Write the team's own parts.

```
# TASKS.md: our plan

## Handoff note

- Done: nothing yet
- Next: Part 1
- Known problem: none yet

## Parts

- [ ] **Part 1: Main view with sample data.** The app opens and shows Maths, Physics and Python with their numbers. Checks: none yet.
- [ ] **Part 2: Mark a class.** Tap Attended or Skipped on a subject. The percentage changes and is saved. Checks: 1, 2.
- [ ] **Part 3: ...** Checks: 3.
- [ ] **Part 4: Edge cases.** Empty name, zero classes, too many subjects. Checks: 4.
```

## 4. The team reviews the plan

1. Show the parts as a short numbered list.
2. Ask the whole team: "Read the parts. Is there anything here you did not ask for?"
3. If they find something, take it out. Say thank you. Finding extra things the agent added is an important skill.
4. Ask: "Is this the right order?" Get a clear yes.

## 5. Save and send

1. Say: "Now I save the plan and send it to GitHub."
2. Run: `git add -A; git commit -m "Plan: parts in TASKS.md"; git push`
3. Say:

```
The plan is saved. Next:
1. Type /4-build to build Part 1.
2. After each part, I check it on the live site. Then I tell you how to check it on this laptop.
```

4. Stop here.

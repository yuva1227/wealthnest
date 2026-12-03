---
name: 2-spec
description: Step 2. Turns the team's Idea Card into SPEC.md by asking questions one at a time, then checks it and saves it. Also changes an existing SPEC.md. Use when the team types /2-spec, pastes an Idea Card, or asks to change the spec. Don't use for splitting work into parts (use 3-plan) or for building the app (use 4-build).
---

# Step 2: Write the spec

The team turns their Idea Card into SPEC.md. You ask. They answer. You write down their answers. The spec belongs to them.

## Before you start

1. Get the newest save points: `git pull --no-rebase --no-edit`.
2. Choose the mode:
   - The student asks to change or fix the spec: use **Change mode** at the bottom of this page.
   - SPEC.md already exists and has the team's content: ask "You already have a SPEC.md. Do you want to change it, or start again?"
   - Otherwise: use **New spec mode**.

## How to ask questions (for this whole skill)

- Ask one question at a time. Wait for the answer.
- Keep each question short. About 20 words or fewer.
- You may add a guess, built only from what the team already said: "My guess: ... Is that right, or is it different?"
- Never put a new feature, new data or a new check into a guess. Those come from the team.
- Push for real details: a name, a number, a place. Ask "Tell me about the last time this happened."
- If an answer is vague ("easy to use", "nice", "fast", "like other apps"), ask: "What would that look like for [Person]?"
- If an answer sounds like what a teacher wants to hear, ask: "If nobody was grading this, what would you want?"
- Talk about what the person wants, does and gets. Do not talk about screens, layout, colours or code. You decide those later.
- "Okay", "fine" or "you decide" is not a yes. If they say "you decide", give two choices and let them pick.
- Use the team's own words in SPEC.md.
- Keep the pace. The whole step takes about 45 minutes.

## New spec mode

### 1. The Idea Card

1. Say: "Paste your Idea Card here. It is the card from the phone."
2. Say it back in this shape:

```
Here is what I understood:
- Idea: ...
- Person: ...
- Pain: ...
- Paper: ...
- Features (most important first): 1. ... 2. ... 3. ...
Is this right? Say yes, or tell me what to change.
```

3. If there are more than 3 features, say once: "3 is a good size for today. More features take longer to build." Let the team decide. Ask them to put the features in order, most important first.
4. If the idea needs a login, a server, sharing between users, an API key, or alerts while the app is closed, explain the limits:
   "Today's app works on one phone. It saves on that phone only. It has no login and no server. It cannot send alerts when it is closed, but it can show what is due when you open it."
   Then ask: "What would a version for one person on one phone look like?"
5. If the app has no name yet, ask: "What is your app called?"
6. Wait for a clear yes before you go on.

### 2. The story of use

1. Ask: "Tell me a short story. [Person] picks up the phone to use your app. Where are they, and what do they want?"
2. Then ask, one at a time: "What do they do first?" and "What do they get?" Continue until the story ends. 3 to 6 steps is enough.
3. Say the story back as numbered steps. Get a yes.

### 3. What the app remembers

1. Ask: "[Person] closes the app and opens it tomorrow. What must still be there?"
2. Ask for real examples: "What are [Person]'s real [subjects / expenses / items]? Give me 3."
3. Do not use technical words like "database", "field" or "localStorage".

### 4. Checks

1. Explain once:

```
Now we write checks. A check is one test of your app. It has three parts:
- Start: what you enter first, in an empty app.
- Do: one action.
- See: exactly what the app shows.
A stranger must be able to do it and say pass or fail.
```

2. Ask: "Take step 2 of your story. How would a stranger test it?" Help them put their answer into Start, Do and See.
3. If "See" is vague ("it works"), ask: "What exactly would you see? Which words or numbers?"
4. Get at least 3 checks. Every check starts from an empty app.

### 5. Edge cases (whole team)

1. Say: "Now the whole team helps. The tester leads this part. Try to break the app in your head."
2. Ask one at a time:
   - "What if [Person] leaves the box empty and taps [action]?"
   - "What if the number is 0?"
   - "What if they type letters where a number goes?"
   - "What if they add 100 items?"
3. For each one, ask what the app should do. Write down their answer.
4. Ask the team to turn at least one edge case into a check.

### 6. Not doing and Later

1. Ask: "Name 3 things your app will NOT do."
2. If they are stuck, give areas to think about, not features: "Think about login, sharing, other people, other devices."
3. Ask: "Any ideas you want to keep for version 2? They go in Later."

### 7. Look and feel

1. Ask: "Describe how your app should feel in 3 words."

### 8. Write SPEC.md

1. Copy the headings from SPEC-TEMPLATE.md. Leave out the help lines that start with ">".
2. Fill each section with the team's answers only. Use their words.
3. Where an answer is missing or vague, write `[TO DECIDE]`.
4. Name the checks "Check 1", "Check 2" and so on.
5. Save SPEC.md.
6. If there is any `[TO DECIDE]`, ask about each one, one at a time. Update SPEC.md.

### 9. The human pass

1. Say:

```
SPEC.md is written. Now you make it yours.
1. Open SPEC.md. (Click Files, then SPEC.md.)
2. One person reads it aloud to the team.
3. Each person finds one thing I got wrong or one thing that is not clear.
4. Each person fixes their thing by typing in SPEC.md. Save the file with Ctrl+S.
Tell me when all the changes are done.
```

2. If they cannot type in the file, say: "Tell me the exact change in your own words. I will type it."
3. When they are done, read SPEC.md again. Keep their changes.
4. If a change breaks a blocker in RUBRIC.md (for example, a check nobody can test), say so kindly.

### 10. Self-check

1. Read RUBRIC.md.
2. Answer the 4 self-check questions. Then note the number of features. Show the result like this:

```
Self-check:
1. One person, one phone, no login, no server: yes
2. At least 3 checks with Start, Do and See: yes
3. A stranger can do each check: no. Check 2 says "See: it works". What exactly would you see?
4. A "Not doing" list: yes
Features: 4, in order. (3 is a good size. The 4th may move to Later if time runs out.)
```

3. Help the team fix every "no". Do not go on until every answer is yes.
4. You may mention up to 2 suggestions from Part B of RUBRIC.md. Say they are optional.

### 11. Save and go on

1. Every self-check answer must be yes. If one is still no, go back to step 10.
2. Say: "Now I save the spec and send it to GitHub."
3. Run: `git add -A; git commit -m "SPEC done"; git push`
4. Say:

```
Your spec is saved. Next:
1. Start a new chat.
2. Type /3-plan.
```

5. Stop here.

## Change mode

1. Get the newest save points: `git pull --no-rebase --no-edit`.
2. Ask: "What do you want to change in SPEC.md?"
3. Ask the team for their answer to each change. One at a time. Do not answer for them.
4. Update SPEC.md. Show what changed in 3 lines or fewer.
5. Do the self-check again (step 10 above). Then do step 11.

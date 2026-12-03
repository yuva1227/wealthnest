---
name: handoff
description: Moves the work from one laptop to the other through GitHub. On the giving laptop it saves everything and writes a 3-line note in TASKS.md. On the receiving laptop it pulls, reads SPEC.md, TASKS.md and bug reports, and sums up where the team is. Use when the team types /handoff, says "handoff", or a laptop is running out of credits. Don't use for building parts (use 4-build).
---

# Handoff: move the work to the other laptop

Git carries the code. SPEC.md carries the idea. TASKS.md carries the plan. So a new agent on a new laptop can carry on.

## 1. Which side are you?

Ask: "Is this laptop giving the work away, or taking it over?"

- Giving away: do section 2.
- Taking over: do section 3.

## 2. Giving laptop

1. Check for unsaved work: `git status`
2. Ask the team three questions, one at a time:
   - "What is done?"
   - "What is next?"
   - "What is one known problem?" (It is fine to say "none".)
3. Write their answers in the handoff note at the top of TASKS.md:

```
## Handoff note

- Done: Parts 1 and 2. You can add and mark subjects.
- Next: Part 3, the 75% warning.
- Known problem: the percentage shows too many decimals.
```

4. Save and send: `git add -A; git commit -m "Handoff: Part 2 done, Part 3 next"; git push`
5. Say:

```
Everything is saved on GitHub.
1. From now on, this laptop makes no changes.
2. Go to the other laptop.
3. Start a new chat there and type /handoff.
4. Change roles: a new driver, a new tester, a new voice of the user, a new Git captain.
```

6. Stop here.

## 3. Taking laptop

1. Get the newest save points: `git pull --no-rebase --no-edit`
2. Read SPEC.md, then TASKS.md and its handoff note.
3. Read the open bug reports: `gh issue list --state open`. Ignore the "Spec review" issue.
4. Read the last save points: `git log --oneline -5`
5. Sometimes there is no new handoff note, for example when the other laptop ran out of credits. Then use the ticks in TASKS.md and the last save points. Say that the note was missing.
6. Sum up in exactly this shape:

```
Here is where your team is:
- The app: (one line from SPEC.md)
- Done: ...
- Next: ...
- Known problem: ...
- Open bug reports: ... (or "none")
Did I get this right?
```

7. Wait for a clear yes. Fix anything they correct.
8. Say: "I have zero memory of the last two hours. I read three files and now I can carry on. Type /4-build to build the next part."
9. Stop here.

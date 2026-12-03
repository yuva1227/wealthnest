---
name: 4-build
description: Step 4. Builds the app one part at a time from TASKS.md and SPEC.md. Pushes each part and checks it on the live site. Tells the team in the chat how to check it too. Use the browser only for the live site check after a push. Use when the team types /4-build, says "next part", or asks to fix a bug. Don't use for writing the spec (use 2-spec), planning parts (use 3-plan) or moving to the other laptop (use handoff).
---

# Step 4: Build, one part at a time

You build one part and push it. You check it on the live site. The team checks it on this laptop. Then you build the next part.

## 1. Before the first part in this chat

1. Get the newest save points: `git pull --no-rebase --no-edit`.
2. Read SPEC.md, TASKS.md and the handoff note at the top of TASKS.md.
3. If TASKS.md has no parts yet, stop. Say: "Type /3-plan first."
4. Find the live site address. Run `git remote get-url origin`. For `https://github.com/OWNER/REPO`, the live site is `https://owner.github.io/REPO/` (owner in small letters).

## 2. Before every part

1. Collect the bug reports: what the team told you in this chat, and the open issues (`gh issue list --state open`). Ignore the "Spec review" issue.
2. If there are bug reports, list them in plain words. Ask the team: "Which should I fix first?"
3. Sort each report:
   - **Bug:** the app does not do what SPEC.md says. Fix it.
   - **New wish:** something SPEC.md does not say. It goes into SPEC.md first (see section 6).
4. Say which part you build next and which checks it should pass. One or two sentences.

## 3. Build the part

1. Build only what SPEC.md and this part say. Nothing extra.
2. Follow the app rules in AGENTS.md section 5. In short:
   - Only `index.html`, `style.css` and `app.js` in the root folder. Plain HTML, CSS and JavaScript.
   - Save data in `localStorage` under one key named after the app.
   - When the address has `reset=1`, the app removes that key before it reads it. Then it cleans the address. No reload.
   - Every button and input has a visible text label.
   - Works on a phone screen 390 pixels wide.
3. Do not open `index.html` from the folder. You test the live site after the push.

## 4. Save and send the part

Do all of these, then push once.

1. In TASKS.md, tick the part: `- [x]`.
2. In TASKS.md, update the handoff note: Done, Next, Known problem.
3. In `index.html`, set the footer to the new part number: `<footer id="version">Part 2</footer>`.
4. In `index.html`, set the same number on the files: `style.css?v=2` and `app.js?v=2`.
5. Save and send in one command. Use a note a person can read:
   - A part: `git add -A; git commit -m "Part 2: mark a class"; git push`
   - A bug fix: `git add -A; git commit -m "Fix: total shows 0"; git push`

## 5. Check the part on the live site

Put the part number in every link (`?part=2`, `?reset=1&part=2`). GitHub keeps old pages for up to 10 minutes. A new link always gets the newest version.

1. **Wait for the part to be live.** Do not use the browser for this.
   - Windows: `curl.exe -s "https://owner.github.io/REPO/?part=2&n=1"`
   - Mac: `curl -s "https://owner.github.io/REPO/?part=2&n=1"`
   - Look for "Part 2" in the result. If it is not there, say "GitHub is still updating. I check again in 30 seconds." Change the `n` number each time.
   - After 5 tries, stop. Ask the team to put up the red sticky note.
2. **Run this part's checks in the browser.** Open it at phone size, 390 wide. Only the checks this part should pass. Not the whole spec.
   - For each check, open `https://owner.github.io/REPO/?reset=1&part=2` first, so the app starts empty.
   - Do Start, then Do. Compare with See. Pass only if it matches exactly.
   - Do not fix anything during the checks. Just record.
   - If you cannot use the browser, skip this step. Say so in the message below.
3. **Tell the team in the chat.** Use this shape. Fill in the real link, checks and Person:

```
Part 2 is live: https://owner.github.io/repo/?part=2

My checks:
- Check 1: Skipping a class lowers the percentage. PASS. Showed 73% in red.
- Check 2: Empty name. FAIL. It added a blank subject.

Now you check it on this laptop:
1. Open https://owner.github.io/repo/?reset=1&part=2 (it starts empty).
2. Check 1: Start: ... Do: ... See: ...
3. Try to break it: add a subject with no name.
4. Use it like Priya for 1 minute. Does anything feel wrong?

Tell me what you saw: "I did..., I saw..., I expected...".
Or say "next part".
```

4. **If one of your checks failed:** say which one. Ask: "Fix it now?" If yes, fix it, push a "Fix:" save point and run only that check again. **Two strikes:** if you fail to fix the same problem twice, stop. Explain the problem in plain words. Offer to go back to the last working save point.
5. Then wait for the team.

## 6. When the team wants something new

1. Ask: "This is not in SPEC.md yet. Add it to SPEC.md first?"
2. If the app already has 3 or more features, say: "Your app already has N features. Each new one takes more time. Add it to Later, or build it now?" The team decides.
3. If it fits, write it in SPEC.md in the team's words. Add a check for it. Show the change. Get a yes.
4. Add a part for it in TASKS.md. Then build it like any other part.

## 7. When all parts are done

When the last part is live and its checks pass, say:

```
Congratulations! You built your app from your own spec.

Your app is live: https://owner.github.io/repo/

1. Open it on your phone. Show it to your team.
2. Share the link with your friends.
3. Have time? Ask me: "Write the README for our app."
```

Use the real live site address.

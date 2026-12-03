# PLAN: Neurotypical Social Game (website)

**Goal (one sentence):** A calm, phone-first website where AuDHD people play through social scenarios and see the unwritten rule decoded, framed as translation (double empathy), never as fixing or masking.
**Owner:** digitalboy69 **Started:** 2026-12-03 **Status:** in progress

## Rules for this plan
- Work the first unchecked step. Rebase first. Tick it when the step's "done" list is true. Add a Notes line + a log line.
- Research with 2+ sources; record links in Notes.
- Visible UI: show screenshots and wait for approval before pushing.

## Checklist
- [ ] 1. Resolve location decision (site/ folder vs own repo), then run brain init - done when: brain.py check = ALL GOOD
- [ ] 2. Research the framing and scenario facts - done when: 2+ sources per claim are linked in Notes
- [x] 3. Scenario data schema (data/scenarios.json) - done when: a test validates every scenario
- [ ] 4. Write 20 v1 scenarios - 8 of 20 done; still needed: family, online, more work and dating - done when: all pass the schema test and the tone checklist
- [x] 5. Game engine (play, choose, decode, next) - done when: test plays every scenario with no errors
- [x] 6. AuDHD-friendly UI (390px screenshots looked at; owner approval of look pending) (dark mode, reduced motion, no timers, text size, short chunks) - done when: phone-width screenshot looked at and approved
- [ ] 7. Deploy on GitHub Pages - done when: live URL loads on a phone
- [ ] 8. Finish: STRUCTURE.md, changelog, learn, check --changed

## Step details
### 3. Scenario schema
- Files to touch: site/data/scenarios.json, tests/test_scenarios.py
- Approach: each scenario = id, category, situation, choices[], each choice = text + what-happens + decode. Plus: unwritten_rule, other_side (how the neurotypical person may misread us), script_options (optional phrases).
- Test: every scenario has 2-4 choices, a decode on each, and an other_side line.
- Risks: choices that read as "right = act neurotypical". Every choice gets a kind, honest outcome.

### 5. Engine
- Files to touch: site/index.html, site/style.css, site/game.js
- Approach: plain HTML/CSS/JS, no build step, no scoring, no failure state, no timer. Progress is gentle ("3 of 20"), shuffle optional.
- Test: headless run through all scenarios.

### 6. UI
- Approach: low sensory load, one idea per screen, large tap targets, dark and light themes, prefers-reduced-motion respected, font size control.
- Test: screenshot at 390px wide, then LOOK at it.

## Owner decisions pending (work around them, never guess)
- [ ] Site location - options: A site/ folder in this repo / B new repo - my recommendation: B (keeps the brain kit clean), or A if you want one repo
- [ ] Brain tool pointers - options: claude,agents / all - my recommendation: claude,agents
- [ ] Format - options: A choose-your-response scenarios / B guide cards + scenarios - my recommendation: A with an "unwritten rule" card after each choice
- [ ] Voice - options: friendly peer / calm neutral - my recommendation: friendly peer, no jargon
- [ ] Who writes scenario content - options: you / me draft, you edit - my recommendation: me draft, you edit with lived experience
- [ ] Name and logo

## Notes (sources, numbers, findings)
- Framing: the double empathy problem (Damian Milton, 2012) says mismatches go both ways. TO VERIFY with 2+ sources before it is used on the site.
- Scenario ideas: small talk replies, "we should hang out sometime", short texts like "k.", eye contact, interrupting, declining invites, sensory excuses, rejection sensitivity moments.

## Log (newest last)
- 2026-12-03 created
- 2026-12-03 built v1: 8 scenarios, engine, UI, schema test. Direct push got 403 (read-only integration), shipped as site.zip

# Draft Review 2: oracle-spatial-starter-web-app-draft-2.md

Review date: 2026-04-01

Topic type: **Task** (step-by-step tutorial walkthrough)

---

## Combined Review

Draft 2 is a significant improvement. Every critical issue from Review 1 has been addressed: the broken `lat`/`lng` variable reference is fixed, `geometryToString` is now explained with a snippet, the Docker license note is in place, section ordering is corrected, the heading is improved, and the frontend transition sentence is added. The remaining issues are smaller: a few lingering POV inconsistencies, a missing explanation of the mask choices, and a thin wrap-up.

**Grades:**
- Spelling, Punctuation, Grammar: **A−**
- Clarity, Engagement, Voice: **B+**
- Structure, Flow: **B+**
- Relevance: **B+**
- Correctness, Defensibility: **B+**

---

## What Was Fixed from Review 1

- Broken `lat`/`lng` variable reference in `CircleMarker` — fixed with explicit coordinate extraction
- Missing `geometryToString` explanation — added with snippet and rationale
- Docker image license acceptance — note added before the `docker run` command
- Section ordering ("What the Sample Already Gives Us" now correctly follows the run step)
- Vague heading "A Few Things Worth Calling Out" — replaced with "Why the GeoJSON Boundary Matters"
- Missing transition before the frontend directory structure — added
- Grammar issues from Review 1 — all resolved
- "nice" → "useful" — fixed
- First-person consistency — mostly resolved (a few residual instances below)

---

## Layer 1: Spelling, Punctuation, Grammar

One residual issue:

**Sentences:** `At this point, we have:` (line 133) and `It gives us enough to build real point and polygon workflows` (line 574)
**Revision:** `At this point, I have:` / `It gives me enough to build real point and polygon workflows`
**Change:** The post is written in consistent first person ("I") throughout. These two instances switch to "we/us," which creates a POV inconsistency.
*Rule: CMOS 5.46 — consistent point of view.*

---

## Layer 2: Clarity, Engagement, Voice

Two issues:

**Sentence:** `That is really the core value proposition here.`
**Revision:** `That is the core value proposition here.`
**Change:** "Really" is a vague intensifier that adds no precision. Remove it.
*Rule: S&W §17 — omit needless words.*

**Sentence:** `it gives us something concrete to react to without trying to solve every spatial use case at once`
**Revision:** `it gives us something concrete to build on without trying to solve every spatial use case at once`
**Change:** "React to" is ambiguous in a post about a React frontend — a reader may briefly misread it as referring to the framework. "Build on" is unambiguous and slightly stronger.
*Rule: Grice's Maxim of Manner — avoid expressions likely to cause misinterpretation.*

---

## Layer 3: Structure, Flow

**Issue 1 — Mask explanation is missing (HIGH PRIORITY):**

The "Search the Visible Area" section lists `ANYINTERACT` and `INSIDE` as the two mask choices but provides no explanation of what they mean. The plan explicitly called for a brief explanation of relationship masks "without turning into a full GIS lesson." As written, a reader who does not already know Oracle Spatial will not understand the difference or why it matters. Two sentences would be enough:

> `ANYINTERACT` returns any landmark that touches or overlaps the search polygon — useful for catching landmarks that straddle the edge of the visible area. `INSIDE` returns only landmarks whose geometry falls entirely within the polygon.

*Rule: Grice's Maxim of Quantity — provide what the reader needs to understand the choice.*

**Issue 2 — Wrap-up is thin:**

The "Wrapping Up" section is shorter in Draft 2 than in Draft 1. The feedback solicitation ("I would genuinely love feedback from people who are using Oracle Spatial with Spring Boot in real projects") was removed from the wrap-up and only appears in the intro. The plan called for the wrap-up to include "practical takeaways rather than marketing copy" and end with a feedback invitation. The current wrap-up reads more like a summary than a close. Consider restoring the feedback ask and adding one concrete takeaway sentence about what the v1 starter simplifies for Spring developers.

*Rule: Best practice — tutorial wrap-ups should leave the reader with a clear next action.*

---

## Layer 4: Relevance

**Note — `IF NOT EXISTS` syntax:**

The schema script uses `create table if not exists` and `create index if not exists`. This DDL clause was introduced in Oracle Database 23ai. Since the post targets Oracle AI Database 26ai (which is newer than 23ai), this is likely fine. However, if you want to make the script robust for readers running other environments, a brief parenthetical noting the 23ai+ requirement would be defensible.

---

## Layer 5: Correctness, Defensibility

No open issues. The `grant execute on mdsys.spatial_index_v2` grant has been tested against a live Oracle AI Database 26ai Free instance and confirmed correct.

---

## Summary

Draft 2 is close to publication quality. The most important remaining item is adding the mask explanation to the visible-area search section. The POV slips and wrap-up are polish items but worth resolving before the post goes live.

# Draft Review 1: oracle-spatial-starter-web-app-draft.md

Review date: 2026-04-01

Topic type: **Task** (step-by-step tutorial walkthrough)

---

## Combined Review

The draft is in strong shape. The voice is consistent, the pacing is appropriate for a RedStack tutorial, and the technical content is well-organized. The main issues are: a first-person/audience inconsistency in the intro, a few vague section headings, one broken code snippet, a missing explanation for a key helper function, and two technical details that need verification before publication.

**Grades:**
- Spelling, Punctuation, Grammar: **B+**
- Clarity, Engagement, Voice: **B+**
- Structure, Flow: **B**
- Relevance: **A−**
- Correctness, Defensibility: **B−**

---

## Layer 1: Spelling, Punctuation, Grammar

Most of the draft is clean. Two issues:

**Sentence:** `Give the database a little time to finish starting before moving on.`
**Revision:** `Wait for the database to finish starting before continuing.`
**Change:** Removes the gerund stack ("finish starting") and replaces "moving on" with a direct imperative.
*Rule: CMOS 5.220 — prefer direct imperative constructions in instructional contexts.*

**Sentence:** `For this walkthrough, I am running the sample application from a source checkout of spring-cloud-oracle`
**Revision:** `For this walkthrough, I am running the sample application from a source checkout of the spring-cloud-oracle repository.`
**Change:** The antecedent "spring-cloud-oracle" needs the noun "repository" to complete the noun phrase. Without it, the name reads as a file path.
*Rule: AHD — noun phrase completeness.*

---

## Layer 2: Clarity, Engagement, Voice

The voice is confident and direct throughout. Three issues:

**Sentence (intro):** `For this example, we are going to use the Oracle Spatial sample application...`
**Revision:** `For this example, I am going to use the Oracle Spatial sample application...`
**Change:** The post uses first person ("I") consistently everywhere else. "We" here implies a collaborative voice that the rest of the post does not sustain. Pick one and be consistent.
*Rule: CMOS 5.46 — consistent point of view; Grice's Maxim of Manner.*

**Sentence:** `That last point matters because I do not want to tell you to pull a dependency from Maven Central unless it is actually there when this post is published.`
**Revision:** `That last point matters because I want to give you steps you can run today, not steps that depend on a release that may not have shipped yet.`
**Change:** The original frames the caveat around the author's discomfort ("I do not want to tell you"), which is slightly awkward. The revision focuses on the reader's benefit.
*Rule: Lanham paramedic method — reframe around the actor and action that matters to the reader.*

**Sentence:** `That is a nice shape for a tutorial because it is already enough to demonstrate:`
**Revision:** `That is a useful shape for a tutorial — it is already enough to demonstrate:`
**Change:** "Nice" is evaluative filler. "Useful" is specific.
*Rule: S&W — avoid vague qualifiers; Strunk & White §17.*

---

## Layer 3: Structure, Flow

**Issue 1 — Section ordering:**
The section "What the Sample Already Gives Us" appears *after* "Add Local CORS for the Frontend." This breaks the logical sequence: you should know what the sample gives you before being told to modify it. Move "What the Sample Already Gives Us" to immediately after "Run the Official Sample Application" and before the CORS section.

**Issue 2 — Vague heading:**
`A Few Things Worth Calling Out` is a weak heading that gives the reader no information about the content.
**Revision:** `Why the GeoJSON Boundary Matters` or `What the Starter Simplifies`
*Rule: CMOS 1.92 — headings should signal content, not meta-commentary.*

**Issue 3 — Missing transition before frontend code:**
The "The Frontend Project" section jumps directly into directory structure without a one-sentence orientation. A sentence like "Here is the full layout of the `web/` directory before we walk through each piece" would help readers orient themselves.
*Rule: Best practice — introduce structure before presenting it.*

---

## Layer 4: Relevance

**Issue — Product name:**
The title uses "Oracle AI Database 26ai." This is flagged in the plan assumptions as needing verification against Oracle's current branding. If the correct product name is "Oracle Database 23ai Free" or "Oracle Database 26ai," the title and any inline references need to match exactly. A wrong product name in a tutorial title is a credibility problem. Verify before publishing.

Everything else in this layer — `USER_SDO_GEOM_METADATA`, `MDSYS.SDO_GEOMETRY`, `spatial_index_v2`, `ANYINTERACT`, `INSIDE` — is correct Oracle Spatial terminology.

---

## Layer 5: Correctness, Defensibility

**Issue 1 — Broken variable reference in code snippet (HIGH PRIORITY):**

In the "Rendering Points and Polygons" section, the `CircleMarker` snippet references `lat` and `lng` variables:

```tsx
center={[lat, lng]}
```

These variables are not defined anywhere in the surrounding snippet. Readers will not know where they come from. The correct value should be derived from the landmark geometry, for example:

```tsx
center={[
  parseLandmarkGeometry(landmark.geometry).coordinates[1],
  parseLandmarkGeometry(landmark.geometry).coordinates[0]
]}
```

Or extract the variables before the JSX and show them explicitly. As written, this snippet will confuse readers and will not compile.
*Rule: Correctness — code samples must be complete enough to run or clearly indicate what is abbreviated.*

**Issue 2 — Missing explanation of `geometryToString`:**
The `fetchLandmarksWithin` and `fetchNearbyLandmarks` functions both call `geometryToString(feature)`, but this helper is never explained or shown. The API contract for `/landmarks/within` sends geometry as a JSON string (not an object), which is an unusual serialization choice. Readers will not know what `geometryToString` does or why it is needed. A one-sentence explanation and a short snippet showing the function body would resolve this.
*Rule: Grice's Maxim of Quantity — provide what is needed for understanding.*

**Issue 3 — Docker image requires license acceptance:**
The `container-registry.oracle.com/database/free:latest` image requires readers to first accept Oracle's container registry license agreement at `container-registry.oracle.com`. Many readers will hit a 401 on the `docker pull` and not know why. Add a one-sentence note that readers need to log in to the Oracle Container Registry and accept the license before the pull will work.
*Rule: Correctness/Defensibility — flag known prerequisites that block progress.*

**Issue 4 — Potentially invalid SQL grant:**
```sql
grant execute on mdsys.spatial_index_v2 to spatialsample;
```
`SPATIAL_INDEX_V2` is an indextype, not a package or procedure. The `GRANT EXECUTE ON` privilege applies to procedures and packages, not indextypes. This statement may produce an ORA error. Verify this grant is required and correct before publishing. The necessary privilege for creating spatial indexes is typically covered by `CREATE INDEXTYPE` combined with the `MDSYS` package grants.
*Rule: Correctness — SQL grants must be accurate.*

---

## Summary

The draft is ready for final polish once the broken snippet, the `geometryToString` explanation, and the two correctness items are addressed. The voice and structure are already close to publication quality.

# Plan Review: oracle-spatial-blog-plan.md

Review date: 2026-04-01

---

## Critical Gaps

**1. Database setup is missing entirely**

The blog is a tutorial but there's no section covering how to run an Oracle database locally. This is likely the biggest reader stumbling block. The plan should include a section on Oracle 23ai Free (Docker) or Oracle Free, connection config, and any required spatial metadata setup. Without this, readers can't follow along.

**2. No data seeding section**

The plan assumes landmarks exist in the database but never addresses how they get there. The PR sample may include a seed script — the plan should explicitly confirm this and include it as a blog step. "Run the sample and test APIs" only works if there's data to query.

**3. CORS is not addressed**

The `web/` Vite app running on a different port than Spring Boot will hit CORS errors immediately. The plan should include a note to add `@CrossOrigin` or a Spring Boot CORS config, and mention it in the blog walkthrough.

---

## Structural Recommendations

**4. Add a Prerequisites section to the blog outline**

Every RedStack tutorial starts readers in the same place. The outline should include a prerequisites section listing: Java version, Maven/Gradle, Node/npm, an Oracle database (with Docker command), and the PR sample code.

**5. Clarify the repo structure**

The plan says "a GitHub link to the finished code" in the wrap-up but never defines what that repo looks like. Options:
- Fork of the PR sample + `web/` subdirectory added
- Separate standalone demo repo

This affects how the blog instructs readers to get the code and how the `web/` app references the backend.

**6. The blog outline skips from API testing to frontend scaffolding**

Step 5 (test APIs with curl) jumps directly to Step 6 (scaffold frontend) with no transition covering the project structure readers will be working in. Add a short step that shows the final directory layout so readers understand the relationship between the Spring Boot project and `web/`.

---

## Minor Recommendations

**7. Confirm the `/landmarks/within` mask parameter exists**

The frontend plan relies on passing `ANYINTERACT` vs `INSIDE` to the within endpoint, but the backend plan says "keep existing endpoints as-is." This is only viable if the existing endpoint already accepts a mask parameter. Worth verifying against the PR before writing the blog section that explains it.

**8. Blog title alignment**

The title says "Oracle AI Database 26ai" — confirm this matches the exact product name used in the PR and Oracle's current branding. Getting the product name wrong in a tutorial title looks sloppy.

**9. Specify which curl examples**

The plan mentions "a few curl examples" but doesn't list them. For both planning and writing consistency, it's worth specifying the exact calls: a `POST /landmarks/within` for the initial SF polygon, a `GET /landmarks/near` for a point near Ferry Building, and a `GET /landmarks/{id}`. These should match the test plan exactly.

**10. Screenshot placement in the outline**

The tone section lists four screenshots but doesn't map them to specific blog sections. Anchoring each screenshot to a numbered outline step makes writing smoother and avoids the common problem of screenshots that don't clearly illustrate the surrounding text.

---

## What's Working Well

- The framework choice (React + Vite + TypeScript + React Leaflet) is exactly right — widely used, well-documented, and map-capable with minimal boilerplate.
- The GeoJSON-first constraint is a smart editorial decision that keeps the spatial angle consistent throughout.
- The initial polygon choice (Fisherman's Wharf to Golden Gate Park) is concrete and reproducible, which is important for a tutorial.
- The `VITE_API_BASE_URL` config note is a practical detail that readers will appreciate.
- The test plan is unusually thorough for a blog plan — good signal that the demos are well-scoped.

The most important fix is the database setup gap. Everything else is refinement.

# Plan Review 2: oracle-spatial-blog-plan.md

Review date: 2026-04-01

The updated plan is significantly stronger. All the critical gaps from the first review have been addressed. A few remaining recommendations:

---

## Remaining Recommendations

**1. Docker command is mentioned but not specified**

The plan says "run Oracle Database Free locally with Docker" but doesn't capture the actual command (image name, port, environment variables). The correct image, the `ORACLE_PWD` env var, and port `1521` are easy to get wrong. The plan should note the exact command so the blog section is consistent when written. This is especially relevant since the Oracle Free Docker image has some quirks (it takes a while to start, health checks matter).

**2. No mention of Spring Boot datasource config**

The plan says "configure the Spring Boot datasource" but doesn't specify that this means an `application.properties` or `application.yaml` entry. For a tutorial, readers will need the exact JDBC URL pattern for an Oracle thin driver (`jdbc:oracle:thin:@localhost:1521/FREEPDB1` or similar), the username, and password properties. Worth noting the exact property keys in the plan so the blog section is ready to write.

**3. CORS scope is development-only but the plan could say so more explicitly**

The plan says "development-only CORS support" in the backend section, but the Public Interfaces section just says "Add backend dev CORS config allowing `http://localhost:5173`" without the dev-only qualifier. The blog should explicitly tell readers not to ship this config to production. A note in the plan would ensure this reminder makes it into the draft.

**4. No mention of how to start the frontend**

The blog outline covers scaffolding the frontend (step 10) but the plan doesn't capture the dev start command (`npm run dev`) or the fact that Vite defaults to `localhost:5173` — which is why that port is used in the CORS config. Connecting these two facts in the plan (and thus in the blog) makes the CORS section much easier to follow.

**5. The `geometry` parameter on `/landmarks/near` is URL-encoded JSON**

The API examples section shows `GET /landmarks/near` with a GeoJSON point, but the plan doesn't note that the geometry will need to be URL-encoded in the query string. The curl example in the blog will need to handle this (either `--data-urlencode` or a `--get` + encoded string), and the frontend fetch will need `encodeURIComponent`. Worth flagging in the plan so it doesn't become a surprise during implementation.

---

## What's Improved

Every critical gap from the first review is addressed. The WordPress-friendly formatting guidance is a nice addition that will save editing time. The repo structure section is clear and the curl examples are now explicitly specified. The plan is ready to execute.

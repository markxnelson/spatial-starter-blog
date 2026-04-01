# RedStack-Style Spatial Starter Blog + Demo Plan

## Summary

- Write the post in your usual RedStack tutorial rhythm: direct "Hi everyone!" opening, a concrete scenario, step-by-step build sections, runnable commands, short explanatory paragraphs around code, and a brief "Wrapping Up" section with practical takeaways rather than marketing copy.
- Frame the article around a simple but real goal: take the new Oracle Spatial Spring Boot starter sample, expose its landmark data through a small UI, and show why GeoJSON-first spatial APIs are easy to use from both Spring Boot and the browser.
- Use a separate `web/` frontend built with React, Vite, TypeScript, and React Leaflet. This keeps the demo on a very common stack, keeps map work simple, and avoids distracting the post with SSR or bundling details.
- Keep every frontend data fetch spatially scoped. Avoid a generic list endpoint so the app always loads landmarks based on a meaningful area or point query.
- Make the tutorial self-contained by explicitly covering local Oracle database setup, sample data seeding, project structure, and local CORS configuration before any frontend work begins.
- Write the final post in a WordPress-friendly format that can be imported or pasted with minimal cleanup: clean Markdown or HTML-compatible heading hierarchy, simple code blocks, no exotic callout syntax, and screenshots placed where they naturally map to WordPress media insertion.
- Use code samples and images liberally throughout the post so readers can follow the build visually and copy concrete examples at each step.
- Assume the Spring Cloud Oracle PR is merged before publication and use the official sample application as the backend instead of maintaining a duplicate backend in this repo.
- Make it clear in the post that this is a v1 release and that we would genuinely love feedback from developers using Oracle Spatial with Spring Boot.

## Blog Outline

1. Title: `Building a Simple Spatial Web App with the New Spring Boot Starter for Oracle AI Database 26ai`
2. Intro: what the new starter adds, why spatial in a normal Spring Boot app is interesting, and what we are going to build.
   - note early that this is the v1 release
   - invite feedback from real Oracle Spatial + Spring Boot users
3. Prerequisites: Java, Maven, Node/npm, Docker, and access to the sample code.
4. Run Oracle Database Free locally in Docker, configure the official sample application's datasource, and explain how its SQL initializes the spatial table, metadata, index, and seed data.
5. The scenario: a tiny San Francisco landmarks app with a REST backend and a browser map.
6. What the PR sample already gives us: landmark REST endpoints, GeoJSON payloads, and spatial query support.
7. Show the final repo structure so readers understand the relationship between the checked-out Spring Cloud Oracle sample backend and the local `web/` app before we start changing code.
8. Run the sample and test the APIs with specific `curl` examples before writing UI code.
9. Add local CORS configuration to the sample backend, if needed, so the Vite frontend can call it during development.
10. Scaffold the frontend with Vite + React + TypeScript.
11. Start the frontend with `npm run dev`, explain why Vite uses `localhost:5173` by default, and connect that to the backend CORS settings.
12. Display landmarks on a Leaflet map by loading an initial polygonal search area.
13. Add "nearest landmark(s)" behavior by clicking the map and calling the near endpoint.
14. Add "search this area" behavior by turning the current map bounds into a polygon and posting it to the within endpoint.
15. Wrap up with what the starter simplified, why the polygon-first loading model works well for a spatial app, and a GitHub link to the finished code.

## Tone And Presentation

- Keep first-person, practical, and lightly conversational.
- Prefer transitions like "Let's start with...", "For this example...", and "A few important things to note...".
- Use short sections with obvious headings instead of long narrative blocks.
- Explain why each step exists before showing code.
- Prefer showing more code than prose when a concrete snippet would teach faster:
  - include setup commands, config files, controller/service snippets, frontend component snippets, and representative fetch helpers
  - include screenshots and diagrams generously when they make a spatial concept or UI state easier to understand
- Keep formatting WordPress-friendly:
  - use a simple heading hierarchy that maps cleanly to WordPress blocks
  - keep lists and tables minimal and conventional
  - avoid custom Markdown extensions, admonitions, collapsible sections, or layout-heavy formatting
  - keep code fences plain so they can be pasted into WordPress code blocks without rework
- Keep screenshots functional and place them in specific sections:
  - after the API smoke-test section: one backend/API screenshot
  - after the initial polygon load section: one initial map screenshot
  - after the nearest-landmark section: one nearest-query screenshot
  - after the visible-area search section: one area-query screenshot

## Backend Plan

- Treat the merged Spring Cloud Oracle sample app as the backend of record.
- Explain in the post that the code is merged into `main`, but the new spatial starter artifacts may not yet be available from Maven Central at publication time, so the sample may need to be run from a source checkout until the next release is published.
- Include an explicit local database setup section in the post:
  - run Oracle Database Free locally with a concrete Docker command
  - use `docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=Welcome1 container-registry.oracle.com/database/free:latest`
  - note that the container must become healthy before the app connects
  - document that we had to create a dedicated sample user manually after the database started by connecting as `system` and running:
    - `create user spatialsample identified by spatialsample;`
    - `grant create session to spatialsample;`
    - `grant create table to spatialsample;`
    - `grant create view to spatialsample;`
    - `grant create sequence to spatialsample;`
    - `grant create procedure to spatialsample;`
    - `grant unlimited tablespace to spatialsample;`
    - `grant create indextype to spatialsample;`
    - `grant create operator to spatialsample;`
    - `grant execute on mdsys.sdo_geometry to spatialsample;`
    - `grant execute on mdsys.sdo_util to spatialsample;`
    - `grant execute on mdsys.sdo_geom to spatialsample;`
    - `grant execute on mdsys.sdo_cs to spatialsample;`
    - `grant execute on mdsys.spatial_index_v2 to spatialsample;`
  - document that we then connected as `spatialsample` and manually created the schema and seed data:
    - `create table landmarks ( id number primary key, name varchar2(200) not null, category varchar2(100) not null, geometry mdsys.sdo_geometry not null );`
    - `insert into user_sdo_geom_metadata (table_name, column_name, diminfo, srid) values ( 'LANDMARKS', 'GEOMETRY', mdsys.sdo_dim_array( mdsys.sdo_dim_element('LONG', -180, 180, 0.005), mdsys.sdo_dim_element('LAT', -90, 90, 0.005) ), 4326 );`
    - `create index landmarks_spatial_idx on landmarks (geometry) indextype is mdsys.spatial_index_v2;`
    - `insert into landmarks (id, name, category, geometry) values (1, 'Ferry Building', 'MARKET', sdo_util.from_geojson('{"type":"Point","coordinates":[-122.3933,37.7955]}', null, 4326));`
    - `insert into landmarks (id, name, category, geometry) values (2, 'Union Square', 'PLAZA', sdo_util.from_geojson('{"type":"Point","coordinates":[-122.4074,37.7879]}', null, 4326));`
    - `insert into landmarks (id, name, category, geometry) values (3, 'Golden Gate Park', 'PARK', sdo_util.from_geojson('{"type":"Polygon","coordinates":[[[-122.511,37.771],[-122.454,37.771],[-122.454,37.768],[-122.511,37.768],[-122.511,37.771]]]}', null, 4326));`
    - `commit;`
  - document the working local run command for the sample app:
    - `cd /home/mark/spring-cloud-oracle/database/starters/oracle-spring-boot-starter-samples/oracle-spring-boot-sample-spatial`
    - `mvn spring-boot:run -Dspring-boot.run.arguments="--spring.datasource.url=jdbc:oracle:thin:@//localhost:1521/FREEPDB1 --spring.datasource.username=spatialsample --spring.datasource.password=spatialsample"`
- Keep the existing `Landmark` contract unchanged: `id`, `name`, `category`, `geometry`.
- Keep the existing spatial endpoints as the core demonstrations:
  - `POST /landmarks`
  - `GET /landmarks/{id}`
  - `GET /landmarks/near`
  - `POST /landmarks/within`
- Keep the `POST /landmarks/within` request shape as `geometry` plus `mask`, since the sample already supports a caller-provided mask.
- Do not add a generic list endpoint.
- Add development-only CORS support for `http://localhost:5173` to the sample backend if the merged sample does not already allow the frontend origin.
- Record the concrete local fix we needed:
  - add `import org.springframework.web.bind.annotation.CrossOrigin;`
  - add `@CrossOrigin(origins = "http://localhost:5173")` on `LandmarkController`
- State explicitly in the post that this CORS setup is for local development only and should not be copied unchanged into production.
- Keep the browser/backend boundary GeoJSON-first throughout the article to match both the starter design and the web mapping ecosystem.

## Repo Structure

- Use the merged Spring Cloud Oracle sample app as the backend and this repo as the frontend-only companion project.
- In the blog, explain clearly that readers will run the official sample backend from the Spring Cloud Oracle repository and the `web/` frontend from this repository.
- Point the wrap-up GitHub links at both:
  - the merged upstream sample in Spring Cloud Oracle
  - this frontend companion repo

## Frontend Plan

- Create a separate app in `web/`.
- Use `react-leaflet` with OpenStreetMap tiles.
- Start the frontend with `npm run dev` and rely on Vite's default dev server port `5173`.
- Center the initial map on San Francisco and load landmarks on startup by posting a GeoJSON polygon to `/landmarks/within`.
- Use an initial polygon based on these reference areas:
  - north: Fisherman's Wharf
  - east: Oracle Park
  - south: Mission
  - west: western edge of Golden Gate Park
- Model that initial search area as a simple bounding polygon so the first load is easy to explain in the blog and easy to reproduce in code.
- Note in the post that we widened the western edge specifically so the initial area includes Golden Gate Park along with the downtown landmarks.
- Show markers for point geometries and polygon overlays for polygon geometries.
- Add a simple results panel with three views: `Initial Area`, `Nearest`, and `Area Search`.
- `Nearest` flow:
  - clicking the map drops a temporary query marker
  - convert the click to a GeoJSON Point
  - URL-encode the GeoJSON when sending it as the `geometry` query parameter
  - call `/landmarks/near?geometry=...&distance=2000&limit=3`
  - highlight the returned results
- `Area Search` flow:
  - a `Search Visible Area` button reads the current map bounds
  - convert the bounds to a GeoJSON Polygon
  - post to `/landmarks/within`
  - highlight matching landmarks
- Initial load flow:
  - build a GeoJSON polygon from the predefined San Francisco bounds
  - call `/landmarks/within` with `ANYINTERACT`
  - render only landmarks that fall inside or interact with that initial area
- Include a simple mask selector for area search with `ANYINTERACT` as default and `INSIDE` as the secondary option so the post can briefly explain relationship masks without turning into a full GIS lesson.
- Use `VITE_API_BASE_URL` for the backend base URL so the frontend can target either the sample app running locally or a deployed backend later.

## Public Interfaces And Config

- Keep `GET /landmarks/{id}`, `GET /landmarks/near`, and `POST /landmarks/within` as-is.
- Add frontend config via `VITE_API_BASE_URL`.
- Document the backend datasource settings explicitly in the post:
  - `spring.datasource.url`
  - `spring.datasource.username`
  - `spring.datasource.password`

## API Examples To Show In The Post

- `GET /landmarks/{id}` using an existing seeded landmark id so readers can verify GeoJSON is coming back correctly.
- `GET /landmarks/near` using a compact GeoJSON point near Ferry Building with `distance=2000` and `limit=3`, sent with URL encoding so the query string is valid.
- `POST /landmarks/within` using the initial San Francisco polygon and `mask: "ANYINTERACT"`.
- `POST /landmarks/within` using the current viewport polygon from the browser map.
- Include the exact Docker run command and the exact datasource configuration snippet among the copied code samples in the post.
- Include the exact working `mvn spring-boot:run -Dspring-boot.run.arguments="..."` sample-app command among the copied code samples in the post.
- Include the exact user-creation grants, schema setup SQL, and seed-data SQL among the copied code samples in the post.

## Test Plan

- Backend verification:
  - the sample database setup works end to end when we create the `spatialsample` user, grant the required privileges, and run the schema and seed SQL manually
  - `GET /landmarks/near` returns nearby results for a clicked point near Ferry Building and Union Square.
  - `POST /landmarks/within` returns sensible results for the initial polygon bounded by Fisherman's Wharf, Oracle Park, Mission, and the western edge of Golden Gate Park.
  - the initial polygon-based load includes both the downtown landmarks and Golden Gate Park.
  - local development requests from the Vite frontend succeed without CORS failures when pointed at the sample backend
  - the documented Docker command, service name, manual user creation, and datasource settings connect successfully to `FREEPDB1`
- Frontend verification:
  - initial page load renders the map and only the landmarks returned for the predefined polygon
  - clicking the map updates the nearest-results panel and map highlighting
  - `Search Visible Area` uses the current viewport polygon and updates overlays and results without a page refresh
  - polygon and point GeoJSON render correctly on the same map
  - the frontend correctly URL-encodes the `geometry` query parameter for `/landmarks/near`
- Editorial verification:
  - the intro and wrap-up should read like existing RedStack posts: approachable, explicit, and tutorial-first
  - every major section should end with a working outcome, not just code listings
  - include at least one short "why this matters" paragraph for the starter and one for the frontend map
  - the draft should be easy to paste or import into WordPress with little to no reformatting beyond normal media placement
  - the post should include plenty of code samples and images, not just short illustrative snippets

## Assumptions

- The current workspace is a planning scratch repo, so the first implementation step after planning will be to scaffold the actual project structure.
- The blog will be a full walkthrough, not just an announcement post.
- The predefined initial polygon is intentionally widened westward so Golden Gate Park is included in the first load alongside the downtown landmarks.
- The sample data setup comes from SQL initialization derived from the PR sample rather than from manual data entry in the blog.
- The PR will be merged before publication, so the backend instructions will target the official sample application rather than a forked copy in this repository.
- The most reliable way to run the sample locally is from the sample module directory with datasource properties passed via `-Dspring-boot.run.arguments`, using the JDBC URL form `jdbc:oracle:thin:@//localhost:1521/FREEPDB1`.
- Based on actual local testing, the sample required a manually created `spatialsample` database user with Oracle Spatial-related grants, manual schema/seed setup, and a local `@CrossOrigin(origins = "http://localhost:5173")` annotation on `LandmarkController` before the frontend worked.
- At draft time, assume the merged code may still be ahead of the next Maven Central release, so the article should avoid implying the new starter jar is already generally available from Central unless that has been verified again before publication.
- The title keeps "Oracle AI Database 26ai" for now, but the exact product naming should be rechecked against Oracle's current branding when drafting the final article title.
- The frontend remains a separate app rather than being bundled into the Spring Boot sample.
- We are optimizing for clarity and common tooling rather than the fewest possible dependencies, which is why the default stack is React + Vite + React Leaflet.
- The blog should treat `localhost:5173` as the expected Vite dev URL unless that port is already occupied, in which case the draft should mention adjusting either the frontend port or the dev CORS setting.

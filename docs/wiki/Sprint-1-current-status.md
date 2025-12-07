# Definition of Done (DoD) — Sprint 1 (Inception)
**Team:** <team name> · **Repo:** <repo url> · **Version:** v1.0 · 

> Purpose: Make acceptance unambiguous. A work item (story/epic/sprint) is “Done” **only** when every applicable box below is checked.
> Scope: Applies to **all backlog items**. Technical DoD (Section J) applies whenever **code changes** occur (mainly Sprint 2+).

---

## A. Per-Story DoD (for every US-XX)
- [ ] **Scope Link present** (S1..S5) and **no out-of-scope behavior** required this iteration.
- [ ] **Story Map link** added: `SM-xx` (two-way: story ↔ `docs/user-story-map/user_story_map.md`).
- [ ] **Acceptance Criteria** (≥3) are **binary & measurable** and all pass, with **evidence** attached.
- [ ] **NFR references** present where relevant (e.g., NFR-01 Units/Methodology, NFR-02 Performance P95, NFR-03 Accessibility).
- [ ] **Priority & Sprint** labelled (e.g., P1 / Sprint-2 candidate) and **dependencies** noted.
- [ ] **Evidence** linked (prototype/chart/report/screenshot/dataset/script, PR/commit).

> Result: If any AC/NFR is unmet or the SM link is missing, the story is **not Done**.

---

## B. Epic-Level DoD (E-xx)
- [ ] All **child stories satisfy Section A** and links are consistent (SM ↔ US).
- [ ] **Cross-story dependencies** resolved or explicitly deferred with Parking-Lot notes.
- [ ] **Epic overview** up to date in `docs/requirements/user_stories_and_ac.md` (section header).

---

## C. Documentation DoD (Sprint 1 scope)
- [ ] `docs/background/background_and_scope.md` updated (In/Out-of-Scope, constraints, non-goals).
- [ ] `docs/background/client_and_context.md` & `docs/background/motivation_and_success_criteria.md` updated.
- [ ] `docs/requirements/user_stories_and_ac.md` contains stories + AC + Scope Link + SM references.
- [ ] `docs/requirements/nfr.md` lists global quality rules (units/methodology, performance P95, accessibility, etc.).
- [ ] `docs/user-story-map/user_story_map.md` explains journeys, priorities, dependencies, **Sprint 2 next steps**.
- [ ] `docs/validation/validation_video.md` (3–5 min, 2–4 scenarios) + `docs/validation/feedback_and_takeaways.md` (how feedback was incorporated).
- [ ] `docs/requirements/ai_assistance_records.md` present **if** AI was used (prompt/output/human edits).

---

## D. Development Environment & Workflow DoD
- [ ] **README** includes: repo structure, **How we work (Workflow)**, and **Sprint Changelog** for this iteration.
- [ ] **Workflow visible**: branches (`main` protected; `feat/*`, `fix/*`), PR process (template, ≥1 review, CI green), board columns (*Backlog → Ready → In Progress → In Review → Done*) with DoR/DoD checkboxes.
- [ ] All **feature branches merged** into `main` for the release snapshot.

---

## E. Visualisation / Reporting DoD (if applicable)
- [ ] ≥4 chart types implemented for MVP KPIs; each chart’s **unit/labels** align with KPI catalogue (NFR-01).
- [ ] **Sector-specific reports**: downloadable sample per sector using synthetic data;  
      **Provide 1–2 priority industry templates; leave template slots and export interfaces for additional sectors.**
- [ ] Empty/error states defined; **P95 ≤ 2.0s** render time on synthetic MVP dataset (NFR-02).

---

## F. Validation DoD
- [ ] **Video** (3–5 min) covers **2–4 user scenarios** relevant to Sprint 1 outcomes.
- [ ] **Evidence of feedback adoption** recorded (notes + links to revised artifacts/PRs).
- [ ] Demos run **end-to-end** with synthetic data (where applicable), showing at least **3 representative KPIs**.

---

## G. Release & Compliance DoD
- [ ] All **required documentation is in `docs/`**.
- [ ] **Sprint Changelog** updated in README **before tagging**.
- [ ] Release created from `main` with correct **tag format** and a short **release note** (links to key docs/video).
- [ ] Repository passes the course **Final Checks**.

---

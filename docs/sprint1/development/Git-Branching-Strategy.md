# Branch Model (GitHub‑Flow‑style)

main: protected; green CI required; tagged releases only

Feature branches: feat/<short-topic> created from main; 1–5 days lifetime

Fix branches: fix/<issue-id>-<short> from main

Hotfix (prod incident): hotfix/<short> from main; merge back to main and open PR to update ongoing branches if needed

# Naming & Commits

Branch: type/scope[-ticket] (e.g., feat/auth-login, fix/1234-null-error)

Conventional Commits (recommended):

feat: add login page

fix(api): return 400 on invalid token

docs(readme): add setup
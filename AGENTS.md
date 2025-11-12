# Repository Guidelines

## Project Structure & Module Organization
- Code lives in `src/`; tests in `tests/`; scripts/automation in `scripts/`; static assets in `assets/`; docs in `docs/`.
- Example layout:
  - `src/feature/` for cohesive modules
  - `tests/feature/` mirrors `src/feature/`
  - `scripts/` for one-off tasks (e.g., `scripts/bootstrap.ps1`)

## Build, Test, and Development Commands
- Build: `make build` (or project toolchain equivalent). If no Makefile, prefer the language’s standard (e.g., `npm run build`, `python -m build`).
- Test: `make test` (or `npm test`, `pytest`, `go test ./...`). Keep tests fast and isolated.
- Run local/dev: `make dev` (or `npm run dev`, framework CLI). Document required env vars in `.env.example`.

## Coding Style & Naming Conventions
- Indentation: 2 spaces for web/JS; 4 spaces for Python; follow language defaults elsewhere.
- Naming: directories/files kebab- or snake-case; types/classes `PascalCase`; functions/vars `camelCase` (JS/TS) or `snake_case` (Python).
- Format/Lint: use standard tools when present (e.g., `prettier` + `eslint`, `black` + `ruff`, `gofmt`). Run formatters before committing.

## Testing Guidelines
- Framework: mirror language norms (e.g., Jest/Vitest, Pytest, Go test). Place tests under `tests/` matching source layout.
- Naming: `tests/<module>_test.*` or `*_spec.*`.
- Coverage: target ≥80% for changed lines; include edge cases and failure paths.

## Commit & Pull Request Guidelines
- Commits: follow Conventional Commits when possible: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`. Keep messages imperative and scoped.
- PRs: include purpose, linked issues, screenshots for UI, and manual test notes. Keep diffs minimal and focused. Request review early for large changes.

## Security & Configuration Tips
- Never commit secrets. Use `.env.local` (gitignored) and provide `.env.example`.
- Validate inputs, sanitize outputs, and avoid unsafe eval/exec patterns.

## Agent-Specific Instructions
- Scope: This AGENTS.md applies to the repo root.
- Behavior: prefer minimal, surgical changes; update or add tests with code changes; avoid destructive ops without confirmation; document new commands in this file or `README.md`.

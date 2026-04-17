# Contributing

Thank you for contributing.

## Development Setup

```bash
npm install
npm run dev
```

## Branch and Commit Guidance

- Create focused branches per change
- Keep commits small and reviewable
- Use clear commit messages

Example:

- `feat: add new case-study card variant`
- `fix: correct contact section link styles`
- `docs: update deployment instructions`

## Code Standards

- Prefer TypeScript-safe patterns
- Keep components small and composable
- Preserve existing design language and spacing system
- Avoid unrelated refactors in feature/fix PRs

## Content Standards

- Keep case-study copy concise
- Highlight outcomes, constraints, and decisions
- Validate frontmatter fields and slug consistency

## Pre-PR Checklist

- `npm run build` succeeds
- No broken links in key routes
- No accidental large files committed
- Documentation updated when behavior changes

# Content Management

Case studies are managed through markdown files in `content/case-studies/`.

## Add a Case Study

1. Create a markdown file named `<slug>.md`
2. Add valid frontmatter fields
3. Write body content using markdown
4. Rebuild and verify route generation

## Required Frontmatter

- `slug`: URL segment
- `title`: Display title
- `headline`: Short top-line summary
- `category`: Project category
- `year`: Project year
- `role`: Your role
- `stack`: Array of technologies/skills
- `result`: Outcome summary
- `summary`: Brief project summary
- `order`: Sort order number
- `metrics`: List of label/value pairs

## Remove a Case Study

1. Delete the corresponding markdown file from `content/case-studies/`
2. Run `npm run build` to ensure routes update correctly
3. Deploy changes

## Best Practices

- Keep summaries concise and outcome-focused
- Use consistent naming for stack items
- Keep `order` unique to avoid sort ambiguity
- Validate grammar and link integrity before deploy

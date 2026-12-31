---
name: familypro-blog-cover-workflow
description: Generate, optimize, attach, reuse, and validate cover images for the familypro Astro multilingual blog. Use whenever creating a new public blog post, adding a cover to an existing post, updating a blog cover, or adding a language variant.
---

# Familypro Blog Cover Workflow

Default to Chinese titles for Chinese articles. Other languages share an English cover for the same `translationKey`.

## Read first

Before acting:

1. Read `AGENTS.md`, `src/content.config.ts`, and every target file under `src/content/blog/**`.
2. Confirm how `coverImage` is rendered in `src/pages/[lang]/blog/[slug].astro`.
3. Load and follow the available `imagegen` skill completely before generating or editing an image.
4. If the task also creates, rewrites, or translates article content, use `familypro-blog-workflow` as well.

## Cover policy

- Choose the cover by frontmatter `locale` before looking for existing assets. Keep `translationKey` unchanged.
- For `zh` and `zh-*`, use a Chinese title by default, including when adding Chinese to an existing translation group. Set `coverImage: /blog-covers/<translationKey>-zh.webp`.
- For other locales, share the English title and `coverImage: /blog-covers/<translationKey>.webp`. When translating from Chinese, reuse a verified English asset or generate it if missing.
- Store each asset under `public/blog-covers/`. Only create covers needed for the requested locales. Leave unrelated legacy covers in place.

- Let the article template place the cover between the article header and Markdown body. Do not duplicate it with Markdown image syntax.
- Let the template use each localized `title` as image alt text.
- Reuse a cover only if its title matches the requested language and topic. Replace existing artwork only on request. Keep the Chinese and English assets separate.
- Keep `updatedDate` at the actual edit date in every blog file whose frontmatter changes.

## Generate the image

1. Read the article title, summary, opening, major sections, and conclusion. Reduce the article to one visual idea.
2. Define the exact cover copy before generating:
   - For Chinese, condense the Chinese `title` or `headline` into one or two short lines. Match the article’s script, preserve product names, and use Chinese for any subtitle. Example: `GPT 代充平台` / `7 家价格与售后对比`.
   - For English, use 3–7 words based on the English title or an accurate equivalent.
   - keep the cover copy semantically aligned with every locale variant
3. Use built-in `image_gen` by default.
4. Generate a wide landscape cover near 16:9 with a strong central composition, safe margins, and details that remain clear at card-thumbnail size.
5. Default to a polished editorial 3D or cinematic illustration on a dark navy/indigo base with restrained topic-specific accent colors. Change medium when the subject clearly calls for photography or another style.
6. Use a consistent title treatment:
   - bold, modern sans-serif typography with strong contrast
   - place the title inside the safe area without covering the main subject
   - render the supplied copy verbatim and exactly once
   - no unrequested text, pseudo-text, extra letters, or unintended UI labels
   - no watermark
   - no official logos or copied product interfaces unless the user explicitly requests them
   - use abstract visual cues for branded products
7. Avoid decorative concepts that do not explain the article. Show the central comparison, process, tradeoff, or outcome.
8. Visually inspect the result for subject accuracy, Chinese character accuracy or English spelling, extra or garbled text, logo imitation, artifacts, composition, and thumbnail readability. Iterate with one targeted change when needed.

## Save and attach

1. Copy the selected built-in image from its generated location into the repository.
2. Convert PNG/JPEG sources to WebP with a visually high-quality setting. Preserve a wide source of roughly 1600 px or more when available and aim to keep the final file under 500 KB.
3. Apply the path for the target locale to each requested post. Check all references before overwriting any shared asset.

## Validate

Run the bundled checker for the affected translation key:

```bash
node .agents/skills/familypro-blog-cover-workflow/scripts/check_blog_covers.mjs --require-zh <translationKey>
```

Use `--require-zh` for new or replaced Chinese covers. Omit it for an audit of legacy content or changes limited to other locales. The checker verifies paths and files. Always inspect the lettering visually.

Then run:

```bash
npm run sync:updated-date
npm run check:references
npm run build
```

Inspect at least one built article page and one list/card page. Verify:

- the cover appears before the Markdown body
- the image URL resolves
- Chinese variants use their Chinese cover and other variants share their English cover for newly generated artwork
- the cover includes accurate, legible text in the intended language
- no unintended or garbled text appears
- localized alt text is present
- `og:image` and `twitter:image` use the cover
- no duplicate Markdown cover was added

Report the final workspace asset path, the prompt used, that built-in image generation was used, the blog files updated, and validation results.

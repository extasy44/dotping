# Jiyun Bang portfolio

The live React site loads [design tokens](src/styles/tokens.css) through [the global stylesheet](src/index.css). Hero, portfolio and case study styles live in separate files in `src/styles`.

## Audit

1. The text-only introduction delayed the first example of Jiyun’s work.
2. One type family gave the headline, client list and metadata similar voices.
3. Equal three-column cards gave every project the same visual weight.
4. Plain text navigation and underline-only toggles made the contact action and selected states easy to miss.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| surface-base | #F8F7F4 | Alabaster canvas |
| surface-elevated | #FFFDF9 | Inputs and raised controls |
| surface-accent | #EDECE6 | Profile section and recessed controls |
| ink | #14171A | Titles and primary text |
| muted | #525866 | Body text and metadata |
| brand-accent | #AB4024 | Terracotta emphasis, primary actions and selected states |
| brand-hover | #863019 | Hovered primary actions |
| available | #35745A | Availability marker |
| rule | #D9D9D3 | Decorative hairlines |
| field-border | #888982 | Input boundaries |

The darkest light surface gives minimum contrast ratios of 15.20 to 1 for ink, 6.02 to 1 for muted text and 5.08 to 1 for terracotta. Use a solid focus outline or field border with a 20% terracotta halo.

## Type and spacing

| Role | Face | Size at a 16px root |
| --- | --- | --- |
| Hero | Newsreader 440 with italic emphasis | 48–83px desktop, 10.9vw up to 80px on narrow layouts |
| Section | Newsreader 440 | 40–64px, 10.5vw for the narrow work toolbar |
| Project title | DM Sans 600 | 20–26px |
| Body | DM Sans 400 | 16–19px |
| Labels and data | JetBrains Mono 400–500 | 12–13px |

Use −0.025em to −0.03em tracking for display and card headings. Set reading copy at 1.6–1.65 line height with a 68ch limit. Use tabular figures throughout.

The spacing scale is 4, 8, 12, 16, 24 and 32px. Gutters scale from 18 to 80px, section padding from 56 to 112px. The content width stops at 1344px. Use 1px rules, 12px outer corners, 8px inner corners and a 2px card lift.

## Assets

The four featured slugs are in [Hero](src/components/Hero.tsx). Local WebP previews in `public/covers` follow the project slug. Update [the cover mapping](src/components/covers.ts) when adding or replacing previews. Case studies retain their original gallery sources. Self-hosted Latin variable fonts and licenses live in `public/fonts`.

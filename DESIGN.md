# Design Brief

## Direction

Kresnayana — a prestigious Indonesian law firm website in formal editorial ivory, navy, charcoal, and gold.

## Tone

Luxury/refined legal authority: quiet ivory grounds, deep navy surfaces, restrained gold accents, and formal serif typography — unmistakably a law firm, never a salon.

## Differentiation

The signature is a navy-on-ivory editorial system with hairline gold rules and a serif wordmark — courtroom gravitas expressed through restrained, precise typography.

## Color Palette

| Token      | OKLCH          | Role                                   |
| ---------- | -------------- | -------------------------------------- |
| background | 0.97 0.012 80  | warm ivory page ground                 |
| foreground | 0.16 0.03 255  | deep navy-charcoal text                |
| card       | 0.99 0.008 80  | elevated ivory surfaces                |
| primary    | 0.22 0.06 260  | deep navy for CTAs and emphasis        |
| accent     | 0.66 0.12 75   | muted gold for highlights and rules    |
| muted      | 0.93 0.014 80  | soft ivory section grounds             |
| border     | 0.88 0.016 80  | hairline warm borders                  |

## Typography

- Display: Fraunces — formal serif for headings, hero, and the Kresnayana wordmark
- Body: General Sans — clean sans for paragraphs, labels, and UI
- Scale: hero `text-5xl md:text-7xl font-semibold tracking-tight`, h2 `text-3xl md:text-5xl font-semibold tracking-tight`, label `text-sm font-semibold tracking-[0.2em] uppercase`, body `text-base md:text-lg`

## Elevation & Depth

Flat ivory surfaces separated by hairline borders and subtle warm shadows; depth comes from layered card/background zones rather than heavy drop shadows.

## Structural Zones

| Zone    | Background     | Border    | Notes                                    |
| ------- | -------------- | --------- | ---------------------------------------- |
| Header  | bg-card/90     | border-b  | sticky, ivory with hairline gold rule    |
| Content | bg-background  | —         | alternate bg-muted/40 for every other section |
| Footer  | primary (navy) | border-t  | navy ground with ivory text and gold accents |

## Spacing & Rhythm

Generous section gaps (`py-24 md:py-32`) with tight micro-spacing inside cards (`gap-4`); formal vertical rhythm suited to long-form legal content.

## Component Patterns

- Buttons: sharp (radius 0.25rem), primary navy with ivory text; secondary ghost with gold border; hover shifts to gold
- Cards: near-square radius, bg-card, hairline border, subtle warm shadow on hover
- Badges: sharp pill-less, gold text on transparent with hairline gold border

## Motion

- Entrance: gentle fade-up with 40-60ms stagger, 0.5s ease-out
- Hover: smooth 0.3s color/border transitions via `--transition-smooth`
- Decorative: none beyond subtle hover — restraint befits legal authority

## Constraints

- Content in Bahasa Indonesia
- Navy/charcoal/gold/ivory palette only; no salon pastels or clay tones
- Formal serif (Fraunces) for headings; clean sans (General Sans) for body
- Do not build article detail page or embedded interactive Google Maps
- Use semantic tokens only — no raw hex or arbitrary color classes

## Signature Detail

A gold hairline rule beneath the Fraunces wordmark and section labels, echoing the scales-of-justice emblem — the single refined detail that reads "prestigious law firm."

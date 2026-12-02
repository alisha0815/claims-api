# Claims desk — DESIGN.md

> Structure adapted from the Stripe DESIGN.md on getdesign.md. All values below are Claims desk's own, taken from the "Claims API screen design" canvas (Main and Today boards).
> This file is the source of truth. Change it first, then the Design System, then `web/app/globals.css` and `web/components/ui`.

## Overview

Claims desk is a travel insurance claims tool: customers report claims, claims handlers review them, admins manage handler accounts. The look is calm and document-like — a light, almost-white canvas, white cards with hairline borders, a serif for page titles and large numbers, a sans for UI text and a mono for labels, IDs, dates and money.

One indigo (`{colors.primary}`) carries action: it fills the main button of an area and colours links and focus rings. Everything else stays neutral, so status colours and errors stand out.

**Key characteristics:**

- Light theme only. Page `{colors.canvas}`, cards `{colors.surface}`, borders are hairlines, not lines you notice.
- Serif (`{typography.display-*}`) only for page titles, section titles and big numbers. All UI text is sans.
- Mono for IDs, policy numbers, dates and amounts, and for small uppercase card labels and table headers.
- Screens never show API paths or HTTP methods (`GET /api/claims`); they are for developers, not for customers or handlers.
- Money and numbers use tabular figures (`tnum`) so columns line up.
- Claim status is always colour + icon + text, never colour alone.
- Flat surfaces: one very soft card shadow, no gradients.

## Colors

### Surface

- **Canvas** (`{colors.canvas}` — `#FAFAFA`): Page background.
- **Surface** (`{colors.surface}` — `#FFFFFF`): Cards, top navigation, inputs.
- **Surface Muted** (`{colors.surface-muted}` — `#F4F4F2`): Quiet panels (request log, notes), segmented-filter track, read-only fields.
- **Surface Subtle** (`{colors.surface-subtle}` — `#F8F8F6`): File drop zone and attachment chips.
- **Hairline** (`{colors.hairline}` — `rgba(0,0,0,0.06)`): 1px borders on cards, navigation and table headers.
- **Hairline Row** (`{colors.hairline-row}` — `rgba(0,0,0,0.04)`): Lines between table rows.
- **Hairline Input** (`{colors.hairline-input}` — `rgba(0,0,0,0.45)`): Borders on inputs (text, date, number, textarea, select). At least 3:1 on `{colors.surface}` and `{colors.canvas}`, because the border is the only thing that shows where the field is.
- **Hairline Control** (`{colors.hairline-control}` — `rgba(0,0,0,0.12)`): Borders on secondary buttons. Decorative — the button's text label identifies it.

### Text

- **Ink** (`{colors.ink}` — `#101011`): Default text. Near-black, never pure black.
- **Ink Mute** (`{colors.ink-mute}` — `#5B5D5C`): Labels, helper text, table headers, IDs and dates in tables.
- **On Primary** (`{colors.on-primary}` — `#FFFFFF`): Text on `{colors.primary}`.

### Brand & Accent

- **Primary** (`{colors.primary}` — `#5F6AD2`): Filled main button, links, focus ring.
- **Primary Hover** (`{colors.primary-hover}` — `#4A55B8`): Hover and pressed state of primary buttons and links.
- **Primary Soft** (`{colors.primary-soft}` — `#F3F4FF`): Selected table row, hover background of quiet controls.

### Feedback

- **Danger** (`{colors.danger}` — `#9A3B35`): Error text, Reject button text.
- **Danger Soft** (`{colors.danger-soft}` — `#F7E3E0`): Error message background.
- **Danger Border** (`{colors.danger-border}` — `rgba(154,59,53,0.35)`): Reject button border.
- **Success** (`{colors.success}` — `#3A6650`): Success text (e.g. "204 No Content", "Status changed").
- **Success Soft** (`{colors.success-soft}` — `#E8F1EC`): Success message background.

### Claim status

Each status has a background, a text/icon colour and a Lucide icon. All icons sit in a circle so the four pills look like one family.

| Status   | Token                       | Background | Text & icon | Icon (lucide-react) |
| -------- | --------------------------- | ---------- | ----------- | ------------------- |
| Received | `{colors.status-received}`  | `#F4F4F2`  | `#5B5D5C`   | `CircleDot`         |
| InReview | `{colors.status-in-review}` | `#F7EED8`  | `#7A5418`   | `Clock`             |
| Approved | `{colors.status-approved}`  | `#E8F1EC`  | `#3A6650`   | `CircleCheck`       |
| Rejected | `{colors.status-rejected}`  | `#F7E3E0`  | `#9A3B35`   | `CircleX`           |

## Typography

### Font Family

- **Serif — Source Serif 4** (Google Fonts), weight 400: page titles, section titles, big numbers.
- **Sans — Inter** (Google Fonts), weights 400 / 500 / 600: all UI text.
- **Mono — IBM Plex Mono** (Google Fonts), weights 400 / 500: card labels, table headers, IDs, policy numbers, dates, amounts.

Loaded with `next/font/google` and exposed as `--font-source-serif`, `--font-inter`, `--font-plex-mono`; Tailwind maps them to `font-serif`, `font-sans`, `font-mono`, and `font-heading` = serif.

### Hierarchy

| Token                      | Family | Size | Weight | Line Height | Letter Spacing | Use                                                    |
| -------------------------- | ------ | ---- | ------ | ----------- | -------------- | ------------------------------------------------------ |
| `{typography.display-xl}`  | serif  | 60px | 400    | 1.04        | -0.025em       | Home / overview title                                  |
| `{typography.display-lg}`  | serif  | 52px | 400    | 1.06        | -0.025em       | Page title ("Claims", "Report a claim")                |
| `{typography.display-md}`  | serif  | 48px | 400    | 1.08        | -0.025em       | Claim title, big claimed amount                        |
| `{typography.stat}`        | serif  | 36px | 400    | 1.0         | -0.02em        | Summary card numbers (`tnum`)                          |
| `{typography.heading-lg}`  | serif  | 28px | 400    | 1.2         | -0.015em       | Section title on a card ("Details", "Status")          |
| `{typography.body-lg}`     | sans   | 17px | 400    | 1.6         | 0              | Page intro text                                        |
| `{typography.body-md}`     | sans   | 14px | 400    | 1.5         | 0              | Default UI text, inputs, table cells                   |
| `{typography.body-strong}` | sans   | 14px | 500    | 1.5         | 0              | Buttons, active nav, emphasis                          |
| `{typography.label}`       | sans   | 13px | 500    | 1.4         | 0              | Form labels (in `{colors.ink-mute}`)                   |
| `{typography.caption}`     | sans   | 12px | 400    | 1.5         | 0              | Helper text, notes under forms                         |
| `{typography.mono-data}`   | mono   | 13px | 400    | 1.4         | 0              | IDs, policy numbers, dates, amounts in tables (`tnum`) |
| `{typography.label-mono}`  | mono   | 11px | 500    | 1.2         | 0.08em         | Uppercase card labels, table headers                   |
| `{typography.pill}`        | mono   | 11px | 500    | 1.2         | 0.06em         | Status pill text                                       |

### Principles

- **Serif is for titles and numbers only.** Never for buttons, labels or table text.
- **Mono marks data.** If it is an identifier, a date or an amount, it is mono.
- **Tabular figures for money.** Every amount, count and ID column uses `font-variant-numeric: tabular-nums`.
- **Money format.** Norwegian grouping with a space and the currency after: `2 500 NOK` (`toLocaleString("nb-NO")`).
- **Mono labels are uppercase in CSS** (`text-transform: uppercase`), written in normal case in the markup.

## Layout

### Spacing System

- **Base unit:** 8px, with 4px and 12px for fine work.
- **Tokens:** `{spacing.xs}` 4px · `{spacing.sm}` 8px · `{spacing.md}` 12px · `{spacing.lg}` 16px · `{spacing.xl}` 24px · `{spacing.xxl}` 32px · `{spacing.3xl}` 40px · `{spacing.4xl}` 56px.
- **Page padding:** `{spacing.4xl}` top, `{spacing.xl}` sides (56px 24px). Mobile: `{spacing.xxl}` top, 20px sides (32px 20px).
- **Gap between page sections:** `{spacing.xxl}` (32px).
- **Card padding:** `{spacing.xxl}` (32px) on main cards, `{spacing.xl}` (24px) on summary and side cards.
- **Form fields:** `{spacing.lg}` (16px) between fields, 6px between a label and its input.

### Grid & Container

- Content is centred in a **1200px** container.
- Summary cards: `grid` with `repeat(auto-fit, minmax(200px, 1fr))`, gap `{spacing.lg}`.
- Main + side layout (claim page): a wrapping flex row — main `flex: 999 1 560px`, side `flex: 1 1 320px`, gap `{spacing.xl}`.

## Elevation & Depth

| Level | Treatment                                                                 | Use                          |
| ----- | ------------------------------------------------------------------------- | ---------------------------- |
| 0     | Flat                                                                      | Page, quiet panels           |
| 1     | `1px {colors.hairline}` border + `box-shadow: 0 1px 2px rgba(0,0,0,0.03)` | Cards                        |
| 2     | `1px rgba(0,0,0,0.08)` border + `box-shadow: 0 1px 2px rgba(0,0,0,0.06)`  | Active segment in the filter |

No larger shadows and no gradients. Depth comes from white cards on `{colors.canvas}`.

## Shapes

### Border Radius Scale

| Token            | Value  | Use                                                           |
| ---------------- | ------ | ------------------------------------------------------------- |
| `{rounded.sm}`   | 6px    | Buttons, inputs, read-only fields                             |
| `{rounded.md}`   | 8px    | Segmented filter track, messages, attachment chips, drop zone |
| `{rounded.lg}`   | 10px   | Cards                                                         |
| `{rounded.pill}` | 9999px | Status pills, role pills                                      |

## Components

### Buttons

All buttons: height 44px, padding `0 18px`, `{rounded.sm}`, `{typography.body-strong}`.

**`button-primary`** — the main action of an area (Submit claim, Save changes, Start review, Approve).

- Background `{colors.primary}`, text `{colors.on-primary}`, no border. Hover `{colors.primary-hover}`.

**`button-secondary`** — other actions (Cancel, Start review when it is not the main action).

- Background `{colors.surface}`, text `{colors.ink}`, 1px `{colors.hairline-control}` border.

**`button-danger`** — destructive or negative decisions (Reject, Delete).

- Background `{colors.surface}`, text `{colors.danger}`, 1px `{colors.danger-border}` border. Hover `{colors.danger-soft}`. Never a filled red button.

**`button-ghost`** — quiet controls with no border (icon buttons in a toolbar, dialog close).

- Background transparent, text `{colors.ink}`. Hover `{colors.primary-soft}`.

**`button-link`** — an action that reads as a link inside text.

- No background or border, text `{colors.primary}`, underline on hover, hover `{colors.primary-hover}`.

**Sizes.** One height (44px) for every button. Text buttons pad `0 18px`; icon-only buttons are 44×44. There is no small size.

**In code** (`web/components/ui/button.tsx`) the variants keep shadcn/ui names, because other shadcn components call them by those names:

| Component          | `variant`     | `size`              |
| ------------------ | ------------- | ------------------- |
| `button-primary`   | `default`     | `default`           |
| `button-secondary` | `outline`     | `default`           |
| `button-danger`    | `destructive` | `default`           |
| `button-ghost`     | `ghost`       | `default` or `icon` |
| `button-link`      | `link`        | `default`           |

### Inputs & Forms

**`field`** — a label above its control.

- Label `{typography.label}` in `{colors.ink-mute}`, gap 6px, control below, error text below the control.

**`text-input`** (also date, number, textarea).

- Height 44px (textarea: auto), padding `0 12px` (textarea `10px 12px`), `{rounded.sm}`, 1px `{colors.hairline-input}` border, background `{colors.surface}`, text `{typography.body-md}` in `{colors.ink}`.
- Number and amount inputs: mono, right-aligned.
- Focus: border `{colors.primary}` plus a focus ring.

**`focus-ring`** — every focusable element (buttons, inputs, links, filter items).

- 2px `{colors.primary}` at full opacity, 2px offset. Never a translucent ring: at 50% opacity it drops to about 2:1.
- Read-only: background `{colors.surface-muted}`, 1px `{colors.hairline}` border, mono for IDs.

**`field-error`** — validation message under a field.

- `{typography.caption}` in `{colors.danger}`. The input gets `aria-invalid="true"` and `aria-describedby` pointing at the message.

**`message`** — a result after an action.

- Error: background `{colors.danger-soft}`, text `{colors.danger}`. Success: background `{colors.success-soft}`, text `{colors.success}`. `{rounded.md}`, padding `10px 12px`, 13px.

### Cards & Containers

**`card`**

- Background `{colors.surface}`, 1px `{colors.hairline}` border, `{rounded.lg}`, Level 1 shadow, padding `{spacing.xxl}`.

**`card-stat`** — summary numbers.

- `card` with padding `20px 24px`: `{typography.label-mono}` label in `{colors.ink-mute}`, then the number in `{typography.stat}`.

**`panel-muted`** — notes and the request log.

- Background `{colors.surface-muted}`, 1px `{colors.hairline}` border, `{rounded.lg}`, padding `20px 24px`.

### Status

**`status-pill`**

- Inline flex, gap 5px, padding `3px 10px`, `{rounded.pill}`, 1px `{colors.hairline}` border, `{typography.pill}`.
- Background and text from the status table above; a 12px Lucide icon (stroke 2) before the text.
- The icon is `aria-hidden="true"`; the text carries the meaning.
- `iconOnly` variant for tight table cells: icon only, with an `sr-only` text label and a `title` tooltip.

### Navigation & Page structure

**`nav-top`**

- Background `{colors.surface}`, bottom 1px `{colors.hairline}`, padding `14px 24px` inside the 1200px container.
- Left: "Claims desk" in serif 24px, then nav links in 14px (active: `{colors.ink}` 500, others `{colors.ink-mute}`). Right: signed-in user and role pill.
- Mobile (< 768px): nav links and the user move into a hamburger menu (`button-ghost`, 44×44, `aria-expanded`) on the right; only "Claims desk" and the menu button stay in the bar.

**`page-header`**

- Title in `{typography.display-lg}` → optional description in `{typography.body-lg}` `{colors.ink-mute}`. Gap 12px.
- An optional primary button sits on the right, aligned to the bottom of the text. On mobile it drops below the description.
- No label above the title.

**`filter-segmented`** — status filter (All, Received, InReview, Approved, Rejected).

- Track: `{colors.surface-muted}`, 1px `{colors.hairline}`, `{rounded.md}`, padding 3px, gap 2px.
- Item: height 44px, padding `0 14px`, `{rounded.sm}`, 13px 500. Inactive: transparent, `{colors.ink-mute}`. Active: `{colors.surface}` with Level 2.
- Items are links that set `?status=`; the active one has `aria-current="page"`.

### Data

**`data-table`** — claims lists.

- Header row: `{typography.label-mono}` in `{colors.ink-mute}`, bottom 1px `{colors.hairline}`, padding `0 12px 10px`.
- Rows: min-height 56px, padding `0 12px`, bottom 1px `{colors.hairline-row}`, `{typography.body-md}`.
- ID, policy and date cells: `{typography.mono-data}` in `{colors.ink-mute}`. Amount: `{typography.mono-data}` in `{colors.ink}`, right-aligned, `tnum`.
- Selected or current row: background `{colors.primary-soft}`.
- A whole row links to its claim page.

## Do's and Don'ts

### Do

- Use one `button-primary` per card or area; everything else is secondary or danger.
- Show status as colour + icon + text (`status-pill`).
- Use tabular figures and the `2 500 NOK` format for every amount.
- Use mono for IDs, policy numbers, dates and amounts.
- Keep touch targets at least 44px high.
- Check contrast: at least 4.5:1 for body text, 3:1 for large text, input borders and focus rings. Borders on buttons with a text label, cards and dividers are decorative and are exempt.

### Don't

- Don't use `{colors.primary}` as a body-text colour.
- Don't use a filled red button; Reject and Delete are `button-danger` (outline).
- Don't use the serif for UI text, buttons or table cells.
- Don't add gradients, emoji or new accent colours.
- Don't tell statuses apart by colour alone.
- Don't show API paths or HTTP methods (`GET /api/claims`) on screens.
- Don't add a dark theme without adding its tokens here first.

## Responsive Behavior

### Breakpoints

| Name    | Width      | Key Changes                                                                                                  |
| ------- | ---------- | ------------------------------------------------------------------------------------------------------------ |
| Desktop | ≥ 1024px   | 1200px container; main + side columns side by side                                                           |
| Tablet  | 768–1023px | Side panel drops below the main card                                                                         |
| Mobile  | < 768px    | One column; hamburger nav; page padding 32px 20px; display titles step down (52 → 36px); summary cards stack |

### Collapsing Strategy

- Layout rows use `flex-wrap: wrap`, so columns stack without extra breakpoints.
- Tables keep their columns and scroll sideways inside an `overflow-x: auto` box (min-width 720px).
- The segmented filter stays on one line and scrolls sideways (`overflow-x: auto`) instead of wrapping onto two lines.
- Buttons and inputs keep their 44px height on every screen size.

## Iteration Guide

1. Change one component or token group at a time.
2. Refer to tokens by name (`{colors.primary}`, `{rounded.lg}`), not by raw value.
3. Order of change: this file → Design System (Claude Design) → `web/app/globals.css` → `web/components/ui`.
4. Run `npx @google/design.md lint DESIGN.md` after edits.
5. Add new variants as new entries; don't change the meaning of an existing token.

### Mapping to shadcn/ui variables (`web/app/globals.css`)

| shadcn variable                             | Token                     |
| ------------------------------------------- | ------------------------- |
| `--background`                              | `{colors.canvas}`         |
| `--foreground`                              | `{colors.ink}`            |
| `--card`, `--popover`                       | `{colors.surface}`        |
| `--card-foreground`, `--popover-foreground` | `{colors.ink}`            |
| `--primary`                                 | `{colors.primary}`        |
| `--primary-foreground`                      | `{colors.on-primary}`     |
| `--secondary`, `--muted`                    | `{colors.surface-muted}`  |
| `--secondary-foreground`                    | `{colors.ink}`            |
| `--muted-foreground`                        | `{colors.ink-mute}`       |
| `--accent`                                  | `{colors.primary-soft}`   |
| `--accent-foreground`                       | `{colors.ink}`            |
| `--destructive`                             | `{colors.danger}`         |
| `--border`                                  | `{colors.hairline}`       |
| `--input`                                   | `{colors.hairline-input}` |
| `--ring`                                    | `{colors.primary}`        |
| `--radius`                                  | `{rounded.lg}` (10px)     |

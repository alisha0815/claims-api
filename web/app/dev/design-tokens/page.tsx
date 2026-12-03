import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  ButtonShowcase,
  Card,
  ClaimsTable,
  Fill,
  Group,
  Messages,
  Section,
  SegmentedControl,
  StatCard,
  STATUSES,
  StatusPill,
  Surfaces,
  TextField,
  TextOnBackgrounds,
} from "./examples";
import {
  ColorSwatch,
  ContainerSample,
  FontSample,
  OverflowCheck,
  RadiusSample,
  ShadowSample,
  SpacingSample,
  TypeSample,
  ViewportBar,
} from "./samples";

// Design token playground: every token in app/globals.css, read back from the
// browser and checked against DESIGN.md. Development only — `next build`
// output (Vercel previews too) returns 404.

export const metadata: Metadata = {
  title: "Design tokens",
  robots: { index: false, follow: false },
};

// Expected values are DESIGN.md's; class names are written out in full so
// Tailwind generates them.
const COLOR_GROUPS: {
  title: string;
  colors: {
    token: string;
    cssVar: string;
    className: string;
    expected: string;
    designName: string;
    use: string;
  }[];
}[] = [
  {
    title: "Core",
    colors: [
      {
        token: "background",
        cssVar: "background",
        className: "bg-background",
        expected: "#FAFAFA",
        designName: "colors.canvas",
        use: "Page background.",
      },
      {
        token: "foreground",
        cssVar: "foreground",
        className: "bg-foreground",
        expected: "#101011",
        designName: "colors.ink",
        use: "Default text.",
      },
      {
        token: "card",
        cssVar: "card",
        className: "bg-card",
        expected: "#FFFFFF",
        designName: "colors.surface",
        use: "Cards, top navigation, inputs.",
      },
      {
        token: "card-foreground",
        cssVar: "card-foreground",
        className: "bg-card-foreground",
        expected: "#101011",
        designName: "colors.ink",
        use: "Text on cards.",
      },
      {
        token: "popover",
        cssVar: "popover",
        className: "bg-popover",
        expected: "#FFFFFF",
        designName: "colors.surface",
        use: "Menus and popovers.",
      },
      {
        token: "popover-foreground",
        cssVar: "popover-foreground",
        className: "bg-popover-foreground",
        expected: "#101011",
        designName: "colors.ink",
        use: "Text in menus and popovers.",
      },
    ],
  },
  {
    title: "Brand",
    colors: [
      {
        token: "primary",
        cssVar: "primary",
        className: "bg-primary",
        expected: "#5F6AD2",
        designName: "colors.primary",
        use: "Filled main button, links, focus ring.",
      },
      {
        token: "primary-foreground",
        cssVar: "primary-foreground",
        className: "bg-primary-foreground",
        expected: "#FFFFFF",
        designName: "colors.on-primary",
        use: "Text on primary.",
      },
      {
        token: "primary-hover",
        cssVar: "primary-hover",
        className: "bg-primary-hover",
        expected: "#4A55B8",
        designName: "colors.primary-hover",
        use: "Hover and pressed primary buttons and links.",
      },
      {
        token: "secondary",
        cssVar: "secondary",
        className: "bg-secondary",
        expected: "#F4F4F2",
        designName: "colors.surface-muted",
        use: "shadcn secondary surface.",
      },
      {
        token: "secondary-foreground",
        cssVar: "secondary-foreground",
        className: "bg-secondary-foreground",
        expected: "#101011",
        designName: "colors.ink",
        use: "Text on secondary.",
      },
      {
        token: "accent",
        cssVar: "accent",
        className: "bg-accent",
        expected: "#F3F4FF",
        designName: "colors.primary-soft",
        use: "Selected table row, hover of quiet controls.",
      },
      {
        token: "accent-foreground",
        cssVar: "accent-foreground",
        className: "bg-accent-foreground",
        expected: "#101011",
        designName: "colors.ink",
        use: "Text on accent.",
      },
    ],
  },
  {
    title: "Neutral",
    colors: [
      {
        token: "muted",
        cssVar: "muted",
        className: "bg-muted",
        expected: "#F4F4F2",
        designName: "colors.surface-muted",
        use: "Quiet panels, filter track, read-only fields.",
      },
      {
        token: "muted-foreground",
        cssVar: "muted-foreground",
        className: "bg-muted-foreground",
        expected: "#5B5D5C",
        designName: "colors.ink-mute",
        use: "Labels, helper text, table headers.",
      },
      {
        token: "border",
        cssVar: "border",
        className: "bg-border",
        expected: "rgba(0, 0, 0, 0.06)",
        designName: "colors.hairline",
        use: "1px borders on cards, navigation, table headers.",
      },
      {
        token: "input",
        cssVar: "input",
        className: "bg-input",
        expected: "rgba(0, 0, 0, 0.45)",
        designName: "colors.hairline-input",
        use: "Input borders (≥ 3:1).",
      },
      {
        token: "ring",
        cssVar: "ring",
        className: "bg-ring",
        expected: "#5F6AD2",
        designName: "colors.primary",
        use: "Focus ring.",
      },
      {
        token: "surface-subtle",
        cssVar: "surface-subtle",
        className: "bg-surface-subtle",
        expected: "#F8F8F6",
        designName: "colors.surface-subtle",
        use: "File drop zone, attachment chips.",
      },
      {
        token: "hairline-row",
        cssVar: "hairline-row",
        className: "bg-hairline-row",
        expected: "rgba(0, 0, 0, 0.04)",
        designName: "colors.hairline-row",
        use: "Lines between table rows.",
      },
      {
        token: "hairline-control",
        cssVar: "hairline-control",
        className: "bg-hairline-control",
        expected: "rgba(0, 0, 0, 0.12)",
        designName: "colors.hairline-control",
        use: "Secondary button border.",
      },
      {
        token: "hairline-strong",
        cssVar: "hairline-strong",
        className: "bg-hairline-strong",
        expected: "rgba(0, 0, 0, 0.08)",
        designName: "colors.hairline-strong",
        use: "Active segment border (Level 2).",
      },
    ],
  },
  {
    title: "Semantic",
    colors: [
      {
        token: "destructive",
        cssVar: "destructive",
        className: "bg-destructive",
        expected: "#9A3B35",
        designName: "colors.danger",
        use: "Error text, Reject button text.",
      },
      {
        token: "danger (alias of destructive)",
        cssVar: "destructive",
        className: "bg-danger",
        expected: "#9A3B35",
        designName: "colors.danger",
        use: "Same colour under its DESIGN.md name.",
      },
      {
        token: "danger-soft",
        cssVar: "danger-soft",
        className: "bg-danger-soft",
        expected: "#F7E3E0",
        designName: "colors.danger-soft",
        use: "Error message background.",
      },
      {
        token: "danger-border",
        cssVar: "danger-border",
        className: "bg-danger-border",
        expected: "rgba(154, 59, 53, 0.35)",
        designName: "colors.danger-border",
        use: "Reject button border.",
      },
      {
        token: "success",
        cssVar: "success",
        className: "bg-success",
        expected: "#3A6650",
        designName: "colors.success",
        use: "Success text.",
      },
      {
        token: "success-soft",
        cssVar: "success-soft",
        className: "bg-success-soft",
        expected: "#E8F1EC",
        designName: "colors.success-soft",
        use: "Success message background.",
      },
    ],
  },
  {
    title: "Claim status",
    colors: [
      {
        token: "status-received",
        cssVar: "status-received",
        className: "bg-status-received",
        expected: "#F4F4F2",
        designName: "colors.status-received",
        use: "Received pill background.",
      },
      {
        token: "status-received-foreground",
        cssVar: "status-received-foreground",
        className: "bg-status-received-foreground",
        expected: "#5B5D5C",
        designName: "colors.status-received",
        use: "Received pill text and icon.",
      },
      {
        token: "status-in-review",
        cssVar: "status-in-review",
        className: "bg-status-in-review",
        expected: "#F7EED8",
        designName: "colors.status-in-review",
        use: "InReview pill background.",
      },
      {
        token: "status-in-review-foreground",
        cssVar: "status-in-review-foreground",
        className: "bg-status-in-review-foreground",
        expected: "#7A5418",
        designName: "colors.status-in-review",
        use: "InReview pill text and icon.",
      },
      {
        token: "status-approved",
        cssVar: "status-approved",
        className: "bg-status-approved",
        expected: "#E8F1EC",
        designName: "colors.status-approved",
        use: "Approved pill background.",
      },
      {
        token: "status-approved-foreground",
        cssVar: "status-approved-foreground",
        className: "bg-status-approved-foreground",
        expected: "#3A6650",
        designName: "colors.status-approved",
        use: "Approved pill text and icon.",
      },
      {
        token: "status-rejected",
        cssVar: "status-rejected",
        className: "bg-status-rejected",
        expected: "#F7E3E0",
        designName: "colors.status-rejected",
        use: "Rejected pill background.",
      },
      {
        token: "status-rejected-foreground",
        cssVar: "status-rejected-foreground",
        className: "bg-status-rejected-foreground",
        expected: "#9A3B35",
        designName: "colors.status-rejected",
        use: "Rejected pill text and icon.",
      },
    ],
  },
];

const RADII: { className: string; expected: number | null }[] = [
  { className: "rounded-sm", expected: 6 },
  { className: "rounded-md", expected: 8 },
  { className: "rounded-lg", expected: 10 },
  { className: "rounded-xl", expected: null },
  { className: "rounded-2xl", expected: null },
  { className: "rounded-3xl", expected: null },
  { className: "rounded-4xl", expected: null },
  { className: "rounded-full", expected: 9999 },
];

const NAV = [
  ["colors", "Colors"],
  ["typography", "Typography"],
  ["layout", "Responsive & layout"],
  ["shape", "Radius & shadow"],
  ["components", "Components"],
] as const;

const PAGE =
  "mx-auto box-content flex max-w-page flex-col gap-section px-page-x";

export default function DesignTokensPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <>
      <ViewportBar />
      {/* Block layout, not flex: a mx-auto box-content container inside a
          flex column shrinks to its content instead of filling the width. */}
      <main className="space-y-section py-page-y">
        <div className={PAGE}>
          <header className="flex flex-col gap-3">
            <h1 className="text-display-lg">Design tokens</h1>
            <p className="max-w-2xl text-body-lg text-muted-foreground">
              Every token in app/globals.css, read back from the browser and
              checked against DESIGN.md. Resize the window across 768px to see
              the responsive values switch.
            </p>
            <nav className="flex flex-wrap gap-x-4 gap-y-1 text-body-md">
              {NAV.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="text-primary underline-offset-4 hover:text-primary-hover hover:underline"
                >
                  {label}
                </a>
              ))}
            </nav>
          </header>

          {/* ── Colors ── */}
          <Section
            id="colors"
            title="Colors"
            description="Swatch = the bg-* utility. Each row shows the :root variable and what the utility resolves to."
          >
            {COLOR_GROUPS.map((group) => (
              <Group key={group.title} title={group.title}>
                <Card className="grid grid-cols-1 gap-x-8 divide-y md:grid-cols-2 md:divide-y-0">
                  {group.colors.map((color) => (
                    <ColorSwatch key={color.className} {...color} />
                  ))}
                </Card>
              </Group>
            ))}

            <Group title="Text on backgrounds">
              <TextOnBackgrounds />
            </Group>

            <Group title="Input border and focus ring">
              <Card className="grid grid-cols-1 gap-4 py-6 md:grid-cols-2">
                <TextField
                  id="tok-input"
                  label="Default (Tab here to see the real focus)"
                  placeholder="Policy number"
                />
                <TextField
                  id="tok-input-focus"
                  label="Focus state (forced)"
                  defaultValue="POL-88213"
                  mono
                  focused
                />
                <TextField
                  id="tok-input-error"
                  label="Invalid"
                  defaultValue="-200"
                  error="Amount must be more than 0."
                />
                <TextField
                  id="tok-input-ro"
                  label="Read-only"
                  defaultValue="CLM-1042"
                  mono
                  readOnly
                />
              </Card>
            </Group>

            <Group title="Cards and subtle surfaces">
              <Surfaces />
            </Group>

            <Group title="Status badges">
              <Card className="flex flex-wrap items-center gap-3 py-5">
                {STATUSES.map((s) => (
                  <StatusPill key={s.label} status={s} />
                ))}
                <span className="mx-2 h-6 w-px bg-border" aria-hidden="true" />
                {STATUSES.map((s) => (
                  <StatusPill key={s.label} status={s} iconOnly />
                ))}
              </Card>
            </Group>
          </Section>

          {/* ── Typography ── */}
          <Section id="typography" title="Typography">
            <Group title="Font families">
              <Card>
                <FontSample
                  token="font-sans"
                  className="font-sans"
                  family="Inter"
                >
                  Report a claim for your trip
                </FontSample>
                <FontSample
                  token="font-serif"
                  className="font-serif"
                  family="Source Serif 4"
                >
                  Report a claim for your trip
                </FontSample>
                <FontSample
                  token="font-heading"
                  className="font-heading"
                  family="Source Serif 4"
                >
                  Report a claim for your trip
                </FontSample>
                <FontSample
                  token="font-mono"
                  className="font-mono"
                  family="IBM Plex Mono"
                >
                  CLM-1042 · 2 500 NOK
                </FontSample>
              </Card>
            </Group>

            <Group title="Responsive type (changes at 48rem)">
              <Card>
                <TypeSample
                  token="display-lg"
                  className="text-display-lg"
                  sampleClassName="font-heading"
                  family="Source Serif 4"
                  expected={{ mobile: 36, desktop: 52 }}
                  lineHeight={1.06}
                  letterSpacing={-0.025}
                >
                  Report a claim
                </TypeSample>
                <TypeSample
                  token="display-md"
                  className="text-display-md"
                  sampleClassName="font-heading"
                  family="Source Serif 4"
                  expected={{ mobile: 32, desktop: 48 }}
                  lineHeight={1.08}
                  letterSpacing={-0.025}
                >
                  Claim CLM-1042
                </TypeSample>
                <TypeSample
                  token="stat"
                  className="text-stat"
                  sampleClassName="font-heading tabular-nums"
                  family="Source Serif 4"
                  expected={{ mobile: 32, desktop: 40 }}
                  lineHeight={1}
                  letterSpacing={-0.02}
                >
                  128
                </TypeSample>
                <TypeSample
                  token="body-lg"
                  className="text-body-lg"
                  sampleClassName="text-muted-foreground"
                  family="Inter"
                  expected={{ mobile: 16, desktop: 17 }}
                  lineHeight={1.6}
                  letterSpacing={0}
                >
                  Tell us what happened on your trip. A claims handler reviews
                  your claim and you can follow its status here.
                </TypeSample>
              </Card>
            </Group>

            <Group title="Fixed type (same size at every width)">
              <Card>
                <TypeSample
                  token="display-xl"
                  className="text-display-xl"
                  sampleClassName="font-heading"
                  family="Source Serif 4"
                  expected={{ mobile: 60, desktop: 60 }}
                  lineHeight={1.04}
                  letterSpacing={-0.025}
                >
                  Today
                </TypeSample>
                <TypeSample
                  token="heading-lg"
                  className="text-heading-lg"
                  sampleClassName="font-heading"
                  family="Source Serif 4"
                  expected={{ mobile: 28, desktop: 28 }}
                  lineHeight={1.2}
                  letterSpacing={-0.015}
                >
                  Details
                </TypeSample>
                <TypeSample
                  token="heading-md"
                  className="text-heading-md"
                  sampleClassName="font-heading"
                  family="Source Serif 4"
                  expected={{ mobile: 24, desktop: 24 }}
                  lineHeight={1.25}
                  letterSpacing={-0.01}
                >
                  Sign in
                </TypeSample>
                <TypeSample
                  token="body-md"
                  className="text-body-md"
                  family="Inter"
                  expected={{ mobile: 14, desktop: 14 }}
                  lineHeight={1.5}
                  letterSpacing={0}
                >
                  The claim was received on 28 November and is waiting for a
                  handler.
                </TypeSample>
                <TypeSample
                  token="body-strong"
                  className="text-body-strong"
                  family="Inter"
                  weight={500}
                  expected={{ mobile: 14, desktop: 14 }}
                  lineHeight={1.5}
                  letterSpacing={0}
                >
                  Submit claim
                </TypeSample>
                <TypeSample
                  token="label"
                  className="text-label"
                  sampleClassName="text-muted-foreground"
                  family="Inter"
                  weight={500}
                  expected={{ mobile: 13, desktop: 13 }}
                  lineHeight={1.4}
                  letterSpacing={0}
                >
                  Policy number
                </TypeSample>
                <TypeSample
                  token="caption"
                  className="text-caption"
                  sampleClassName="text-muted-foreground"
                  family="Inter"
                  expected={{ mobile: 12, desktop: 12 }}
                  lineHeight={1.5}
                  letterSpacing={0}
                >
                  We reply within two working days.
                </TypeSample>
                <TypeSample
                  token="mono-data"
                  className="text-mono-data"
                  sampleClassName="font-mono tabular-nums"
                  family="IBM Plex Mono"
                  expected={{ mobile: 13, desktop: 13 }}
                  lineHeight={1.4}
                  letterSpacing={0}
                >
                  CLM-1042 · POL-88213 · 2026-11-28 · 2 500 NOK
                </TypeSample>
                <TypeSample
                  token="label-mono"
                  className="text-label-mono"
                  sampleClassName="font-mono uppercase text-muted-foreground"
                  family="IBM Plex Mono"
                  weight={500}
                  expected={{ mobile: 11, desktop: 11 }}
                  lineHeight={1.2}
                  letterSpacing={0.08}
                >
                  Open claims
                </TypeSample>
                <TypeSample
                  token="pill"
                  className="text-pill"
                  sampleClassName="font-mono"
                  family="IBM Plex Mono"
                  weight={500}
                  expected={{ mobile: 11, desktop: 11 }}
                  lineHeight={1.2}
                  letterSpacing={0.06}
                >
                  InReview
                </TypeSample>
              </Card>
            </Group>
          </Section>

          {/* ── Responsive & layout ── */}
          <Section
            id="layout"
            title="Responsive & layout"
            description="Mobile values in :root, desktop values in the 48rem @media. Nothing here is switched by JavaScript; the readouts only measure."
          >
            <Group title="Responsive heading and statistic">
              <Card className="flex flex-col gap-section py-6">
                <div className="flex flex-col gap-3">
                  <h3 className="text-display-lg">Report a claim</h3>
                  <p className="text-body-lg text-muted-foreground">
                    display-lg 36 → 52px, body-lg 16 → 17px.
                  </p>
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
                  <StatCard label="Open claims" value="128" />
                  <StatCard label="In review" value="42" />
                  <StatCard label="Approved this week" value="17" />
                </div>
              </Card>
            </Group>

            <Group title="Spacing">
              <Card className="flex flex-col gap-6 py-6">
                <SpacingSample
                  token="page-x"
                  className="px-page-x"
                  property="padding-left"
                  expected={{ mobile: 20, desktop: 24 }}
                >
                  <Fill>content</Fill>
                </SpacingSample>
                <SpacingSample
                  token="page-y"
                  className="py-page-y"
                  property="padding-top"
                  expected={{ mobile: 32, desktop: 56 }}
                >
                  <Fill>content</Fill>
                </SpacingSample>
                <SpacingSample
                  token="section"
                  className="flex flex-col gap-section"
                  property="row-gap"
                  expected={{ mobile: 24, desktop: 32 }}
                >
                  <Fill>section 1</Fill>
                  <Fill>section 2</Fill>
                </SpacingSample>
                <SpacingSample
                  token="section"
                  className="space-y-section"
                  property="margin-bottom"
                  measureFirstChild
                  expected={{ mobile: 24, desktop: 32 }}
                >
                  <Fill>section 1</Fill>
                  <Fill>section 2</Fill>
                </SpacingSample>
              </Card>
            </Group>

            <Group title="Page container (full width below) and overflow">
              <Card className="py-4">
                <OverflowCheck />
              </Card>
            </Group>
          </Section>
        </div>

        {/* Outside the page container on purpose: it shows the real
            container against the full window width. */}
        <ContainerSample />

        <div className={PAGE}>
          {/* ── Radius & shadow ── */}
          <Section id="shape" title="Radius & shadow">
            <Group title="Radius">
              <Card className="grid grid-cols-2 gap-6 py-6 sm:grid-cols-4">
                {RADII.map((r) => (
                  <RadiusSample key={r.className} {...r} />
                ))}
              </Card>
            </Group>

            <Group title="Shadow">
              <Card className="grid grid-cols-1 gap-6 py-6 md:grid-cols-2">
                <ShadowSample
                  token="shadow-card"
                  className="shadow-card"
                  expected="rgba(0, 0, 0, 0.03) 0px 1px 2px 0px"
                  use="Card (Level 1)"
                />
                <ShadowSample
                  token="shadow-segment"
                  className="shadow-segment"
                  expected="rgba(0, 0, 0, 0.06) 0px 1px 2px 0px"
                  use="Active segment (Level 2)"
                />
              </Card>
            </Group>

            <Group title="Segmented control (shadow-segment on the active item)">
              <SegmentedControl />
            </Group>
          </Section>

          {/* ── Components ── */}
          <Section id="components" title="Components">
            <Group title="Buttons">
              <ButtonShowcase />
            </Group>

            <Group title="Card with section heading, input and actions">
              <Card className="flex flex-col gap-6 p-8">
                <h3 className="font-heading text-heading-lg">Details</h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <TextField
                    id="tok-card-policy"
                    label="Policy number"
                    placeholder="POL-00000"
                  />
                  <TextField
                    id="tok-card-amount"
                    label="Amount (NOK)"
                    placeholder="0"
                    mono
                  />
                </div>
                <Messages />
              </Card>
            </Group>

            <Group title="Statistic cards">
              <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
                <StatCard label="Received" value="64" />
                <StatCard label="In review" value="42" />
                <StatCard label="Approved" value="17" />
                <StatCard label="Rejected" value="5" />
              </div>
            </Group>

            <Group title="Status badges">
              <div className="flex flex-wrap gap-3">
                {STATUSES.map((s) => (
                  <StatusPill key={s.label} status={s} />
                ))}
              </div>
            </Group>

            <Group title="Table rows (scrolls inside its box below 720px)">
              <ClaimsTable />
            </Group>
          </Section>
        </div>
      </main>
    </>
  );
}

// Server-rendered examples for the design token playground: the DESIGN.md
// components built from the existing tokens, until real components exist.

import {
  ArrowRight,
  CircleCheck,
  CircleDot,
  CircleX,
  Clock,
  Menu,
  Send,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** DESIGN.md fixed type tokens with their family / case classes. */
const T = {
  "heading-lg": "font-heading text-heading-lg",
  "body-md": "text-body-md",
  "body-strong": "text-body-strong",
  label: "text-label text-muted-foreground",
  caption: "text-caption",
  "mono-data": "font-mono text-mono-data tabular-nums",
  "label-mono": "font-mono text-label-mono uppercase",
  pill: "font-mono text-pill",
} as const;

// ── Layout helpers ──────────────────────────────────────────────────────────

export function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-16 flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-display-md">{title}</h2>
        {description && (
          <p className="max-w-2xl text-body-lg text-muted-foreground">
            {description}
          </p>
        )}
      </header>
      {children}
    </section>
  );
}

export function Group({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className={cn(T["label-mono"], "font-sans text-muted-foreground")}>
        {title}
      </h3>
      {children}
    </div>
  );
}

export function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "min-w-0 rounded-lg border bg-card px-6 shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Fill({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-sm border bg-card px-3 py-2 font-mono text-xs text-muted-foreground">
      {children}
    </div>
  );
}

// ── Status ──────────────────────────────────────────────────────────────────

// DESIGN.md "Claim status" table. Class names are written out in full so
// Tailwind can see them.
export const STATUSES: {
  label: string;
  token: string;
  icon: LucideIcon;
  className: string;
}[] = [
  {
    label: "Received",
    token: "status-received",
    icon: CircleDot,
    className: "bg-status-received text-status-received-foreground",
  },
  {
    label: "InReview",
    token: "status-in-review",
    icon: Clock,
    className: "bg-status-in-review text-status-in-review-foreground",
  },
  {
    label: "Approved",
    token: "status-approved",
    icon: CircleCheck,
    className: "bg-status-approved text-status-approved-foreground",
  },
  {
    label: "Rejected",
    token: "status-rejected",
    icon: CircleX,
    className: "bg-status-rejected text-status-rejected-foreground",
  },
];

/** DESIGN.md status-pill, built inline until a StatusPill component exists. */
export function StatusPill({
  status,
  iconOnly = false,
}: {
  status: (typeof STATUSES)[number];
  iconOnly?: boolean;
}) {
  const Icon = status.icon;
  if (iconOnly) {
    return (
      <span
        className={cn(
          "inline-flex size-6 items-center justify-center rounded-full border",
          status.className,
        )}
        title={status.label}
      >
        <Icon aria-hidden="true" className="size-3" strokeWidth={2} />
        <span className="sr-only">{status.label}</span>
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.25 rounded-full border px-2.5 py-0.75",
        T.pill,
        status.className,
      )}
    >
      <Icon aria-hidden="true" className="size-3" strokeWidth={2} />
      {status.label}
    </span>
  );
}

// ── Colour usage ────────────────────────────────────────────────────────────

const TEXT_ON_BG: { bg: string; fg: string; label: string }[] = [
  { bg: "bg-background", fg: "text-foreground", label: "Page text on canvas" },
  { bg: "bg-card", fg: "text-card-foreground", label: "Card text on surface" },
  {
    bg: "bg-primary",
    fg: "text-primary-foreground",
    label: "On primary (filled button)",
  },
  {
    bg: "bg-secondary",
    fg: "text-secondary-foreground",
    label: "Text on surface-muted",
  },
  {
    bg: "bg-muted",
    fg: "text-muted-foreground",
    label: "Muted text on surface-muted",
  },
  {
    bg: "bg-accent",
    fg: "text-accent-foreground",
    label: "Selected row (primary-soft)",
  },
  {
    bg: "bg-danger-soft",
    fg: "text-destructive",
    label: "Error message",
  },
  { bg: "bg-success-soft", fg: "text-success", label: "Success message" },
];

export function TextOnBackgrounds() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {TEXT_ON_BG.map(({ bg, fg, label }) => (
        <div key={bg} className={cn("rounded-md border px-4 py-3", bg, fg)}>
          <p className={T["body-strong"]}>{label}</p>
          <p className={T["mono-data"]}>
            {bg} · {fg}
          </p>
        </div>
      ))}
    </div>
  );
}

const INPUT =
  "h-11 w-full min-w-0 rounded-sm border border-input bg-card px-3 text-body-md text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring aria-invalid:border-destructive";

/** DESIGN.md field + text-input. */
export function TextField({
  id,
  label,
  placeholder,
  error,
  focused = false,
  readOnly = false,
  defaultValue,
  mono = false,
}: {
  id: string;
  label: string;
  placeholder?: string;
  error?: string;
  /** Shows the focus state without focus, for side-by-side checking. */
  focused?: boolean;
  readOnly?: boolean;
  defaultValue?: string;
  mono?: boolean;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className={T.label}>
        {label}
      </label>
      <input
        id={id}
        placeholder={placeholder}
        defaultValue={defaultValue}
        readOnly={readOnly}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          INPUT,
          focused &&
            "border-primary outline-2 outline-offset-2 outline-ring outline-solid",
          readOnly && "border-border bg-muted",
          mono && "font-mono",
        )}
      />
      {error && (
        <p id={`${id}-error`} className={cn(T.caption, "text-destructive")}>
          {error}
        </p>
      )}
    </div>
  );
}

export function Surfaces() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div className="flex flex-col gap-1 rounded-lg border bg-card p-6 shadow-card">
        <span className={cn(T["label-mono"], "text-muted-foreground")}>
          card
        </span>
        <span className={T["body-md"]}>
          bg-card · border · rounded-lg · shadow-card
        </span>
      </div>
      <div className="flex flex-col gap-1 rounded-lg border bg-muted px-6 py-5">
        <span className={cn(T["label-mono"], "text-muted-foreground")}>
          panel-muted
        </span>
        <span className={T["body-md"]}>bg-muted · border · rounded-lg</span>
      </div>
      <div className="flex flex-col gap-1 rounded-md border border-dashed border-hairline-control bg-surface-subtle px-6 py-5">
        <span className={cn(T["label-mono"], "text-muted-foreground")}>
          drop zone
        </span>
        <span className={T["body-md"]}>bg-surface-subtle · rounded-md</span>
      </div>
    </div>
  );
}

// ── Buttons ─────────────────────────────────────────────────────────────────

function ButtonRow({
  token,
  code,
  children,
}: {
  token: string;
  code: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 py-5 md:flex-row md:items-center md:gap-6">
      <div className="flex shrink-0 flex-col gap-0.5 md:w-48">
        <span className="font-mono text-xs font-medium">{token}</span>
        <span className="font-mono text-xs text-muted-foreground">{code}</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export function ButtonShowcase() {
  return (
    <Card className="flex flex-col divide-y">
      <ButtonRow token="button-primary" code='variant="default"'>
        <Button>Submit claim</Button>
        <Button>
          <Send data-icon="inline-start" />
          Submit claim
        </Button>
        <Button disabled>Submit claim</Button>
      </ButtonRow>
      <ButtonRow token="button-secondary" code='variant="outline"'>
        <Button variant="outline">Cancel</Button>
        <Button variant="outline">
          Start review
          <ArrowRight data-icon="inline-end" />
        </Button>
        <Button variant="outline" disabled>
          Cancel
        </Button>
      </ButtonRow>
      <ButtonRow token="button-danger" code='variant="destructive"'>
        <Button variant="destructive">Reject</Button>
        <Button variant="destructive">
          <Trash2 data-icon="inline-start" />
          Delete
        </Button>
        <Button variant="destructive" disabled>
          Reject
        </Button>
      </ButtonRow>
      <ButtonRow token="button-ghost" code='variant="ghost"'>
        <Button variant="ghost">Clear filters</Button>
        <Button variant="ghost" size="icon" aria-label="Open menu">
          <Menu />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Close">
          <X />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Close" disabled>
          <X />
        </Button>
      </ButtonRow>
      <ButtonRow token="button-link" code='variant="link"'>
        <Button variant="link">View policy</Button>
        <Button variant="link" disabled>
          View policy
        </Button>
      </ButtonRow>
    </Card>
  );
}

// ── Composite examples ──────────────────────────────────────────────────────

/** DESIGN.md filter-segmented. Static: no links, nothing to navigate to. */
export function SegmentedControl() {
  const items = ["All", ...STATUSES.map((s) => s.label)];
  return (
    <div className="overflow-x-auto">
      <div className="inline-flex gap-0.5 rounded-md border bg-muted p-0.75">
        {items.map((item, i) => (
          <span
            key={item}
            aria-current={i === 0 ? "page" : undefined}
            className={cn(
              "inline-flex h-11 items-center rounded-sm border border-transparent px-3.5 text-label whitespace-nowrap",
              i === 0
                ? "border-hairline-strong bg-card text-foreground shadow-segment"
                : "text-muted-foreground",
            )}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/** DESIGN.md card-stat. */
export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border bg-card px-6 py-5 shadow-card">
      <span className={cn(T["label-mono"], "text-muted-foreground")}>
        {label}
      </span>
      <span className="font-heading text-stat tabular-nums">{value}</span>
    </div>
  );
}

const ROWS = [
  {
    id: "CLM-1042",
    policy: "POL-88213",
    date: "2026-11-28",
    amount: 2500,
    status: STATUSES[1],
    selected: true,
  },
  {
    id: "CLM-1041",
    policy: "POL-77102",
    date: "2026-11-27",
    amount: 18400,
    status: STATUSES[2],
    selected: false,
  },
  {
    id: "CLM-1039",
    policy: "POL-60451",
    date: "2026-11-25",
    amount: 640,
    status: STATUSES[3],
    selected: false,
  },
];

/** DESIGN.md data-table: scrolls sideways inside its own box, min-width 720px. */
export function ClaimsTable() {
  return (
    <div className="overflow-x-auto rounded-lg border bg-card pt-4 shadow-card">
      <table className="w-full min-w-180 border-collapse">
        <thead>
          <tr
            className={cn(
              T["label-mono"],
              "border-b text-left text-muted-foreground",
            )}
          >
            <th className="px-3 pb-2.5 font-medium">Claim</th>
            <th className="px-3 pb-2.5 font-medium">Policy</th>
            <th className="px-3 pb-2.5 font-medium">Date</th>
            <th className="px-3 pb-2.5 font-medium">Status</th>
            <th className="px-3 pb-2.5 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody className={T["body-md"]}>
          {ROWS.map((row) => (
            <tr
              key={row.id}
              className={cn(
                "h-14 border-b border-hairline-row last:border-b-0",
                row.selected && "bg-accent",
              )}
            >
              <td className={cn(T["mono-data"], "px-3 text-muted-foreground")}>
                {row.id}
              </td>
              <td className={cn(T["mono-data"], "px-3 text-muted-foreground")}>
                {row.policy}
              </td>
              <td className={cn(T["mono-data"], "px-3 text-muted-foreground")}>
                {row.date}
              </td>
              <td className="px-3">
                <StatusPill status={row.status} />
              </td>
              <td className={cn(T["mono-data"], "px-3 text-right")}>
                {row.amount.toLocaleString("nb-NO")} NOK
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Messages() {
  return (
    <div className="flex flex-col gap-3">
      <p className="rounded-md bg-danger-soft px-3 py-2.5 text-body-md text-destructive">
        Could not save the claim. Check the amount and try again.
      </p>
      <p className="rounded-md bg-success-soft px-3 py-2.5 text-body-md text-success">
        Status changed to Approved.
      </p>
    </div>
  );
}

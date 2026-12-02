"use client";

// Client-side readouts for the design token playground. Every value shown
// here is read back from the browser with getComputedStyle, so the page
// checks what Tailwind and globals.css actually produce, not what we expect.
// Expected values come from DESIGN.md and are only used for the ✓ / ✗ checks.

import { useRef, useSyncExternalStore, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type Expected = { mobile: number; desktop: number };

function subscribeResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  // Fonts load after hydration; re-read so font-family and metrics settle.
  document.fonts?.addEventListener("loadingdone", onChange);
  return () => {
    window.removeEventListener("resize", onChange);
    document.fonts?.removeEventListener("loadingdone", onChange);
  };
}

/** Same breakpoint as the @media in app/globals.css (Tailwind md:). */
function useDesktop() {
  return useSyncExternalStore(
    subscribeResize,
    () => window.matchMedia("(width >= 48rem)").matches,
    () => false,
  );
}

/** Reads from the referenced element, again on every resize. */
function useComputed<T extends HTMLElement>(read: (el: T) => string) {
  const ref = useRef<T>(null);
  const value = useSyncExternalStore(
    subscribeResize,
    () => (ref.current ? read(ref.current) : ""),
    () => "",
  );
  return [ref, value] as const;
}

/** "normal" (letter-spacing: 0) and other keywords read as 0. */
function px(value: string | undefined) {
  const n = Number.parseFloat(value ?? "");
  return Number.isNaN(n) ? 0 : n;
}

function round(n: number, digits = 2) {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

function Check({ ok, expected }: { ok: boolean; expected: string }) {
  return (
    <span className={ok ? "text-success" : "text-destructive"}>
      {ok ? "✓ OK" : `✗ expected ${expected}`}
    </span>
  );
}

function Readout({ rows }: { rows: [string, ReactNode, ReactNode?][] }) {
  return (
    // Labels are long token names: cap their column at half the width and
    // let them break, so the value column keeps room on a 375px screen.
    <dl className="grid grid-cols-[fit-content(50%)_minmax(0,1fr)] gap-x-4 gap-y-1 font-mono text-xs">
      {rows.map(([label, value, check]) => (
        <div key={label} className="contents">
          <dt className="min-w-0 break-all text-muted-foreground">{label}</dt>
          <dd className="flex min-w-0 flex-wrap gap-x-3 wrap-break-word">
            <span className="min-w-0">{value}</span>
            {check}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Meta({
  token,
  className,
  note,
}: {
  token: string;
  className: string;
  note?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
      <span className="font-medium text-foreground">{token}</span>
      <span className="wrap-break-word">{className}</span>
      {note && <span>{note}</span>}
    </div>
  );
}

function breakpoints(expected: Expected) {
  return `≥ 768px: ${expected.desktop}px · < 768px: ${expected.mobile}px`;
}

// ── Viewport ────────────────────────────────────────────────────────────────

export function ViewportBar() {
  const width = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth,
    () => 0,
  );
  return (
    <div className="sticky top-0 z-10 border-b bg-card">
      <div className="mx-auto box-content flex max-w-page flex-wrap items-center justify-between gap-x-4 gap-y-1 px-page-x py-3 font-mono text-xs">
        <span className="text-muted-foreground">
          Design tokens · local only
        </span>
        <span className="flex items-center gap-3">
          {width > 0 && <span>{width}px</span>}
          {/* The label is switched by CSS (md:), the same rule as the tokens,
              so it can't disagree with them. */}
          <span className="rounded-full border bg-status-in-review px-2 py-0.5 text-status-in-review-foreground md:hidden">
            &lt; 48rem · mobile values
          </span>
          <span className="hidden rounded-full border bg-status-approved px-2 py-0.5 text-status-approved-foreground md:inline">
            ≥ 48rem · desktop values
          </span>
        </span>
      </div>
    </div>
  );
}

// ── Colour ──────────────────────────────────────────────────────────────────

type Rgba = [number, number, number, number];

/** Parses #rrggbb, rgb()/rgba() and color(srgb …) into 0–255 channels. */
function parseColor(input: string): Rgba | null {
  const s = input.trim().toLowerCase();
  const hex = /^#([0-9a-f]{6})$/.exec(s);
  if (hex) {
    const n = Number.parseInt(hex[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const nums = s.match(/-?[\d.]+(e-?\d+)?/g)?.map(Number) ?? [];
  if (s.startsWith("rgb") && nums.length >= 3) {
    return [nums[0], nums[1], nums[2], nums[3] ?? 1];
  }
  if (s.startsWith("color(srgb") && nums.length >= 3) {
    return [nums[0] * 255, nums[1] * 255, nums[2] * 255, nums[3] ?? 1];
  }
  return null;
}

function sameColor(a: string, b: string) {
  const x = parseColor(a);
  const y = parseColor(b);
  if (!x || !y) return false;
  return (
    x.slice(0, 3).every((v, i) => Math.abs(v - y[i]) <= 1) &&
    Math.abs(x[3] - y[3]) <= 0.01
  );
}

export function ColorSwatch({
  token,
  cssVar,
  className,
  expected,
  designName,
  use,
}: {
  /** Tailwind colour name, e.g. "primary" → bg-primary, text-primary. */
  token: string;
  /** The :root variable behind it, without "--". */
  cssVar: string;
  /** The literal bg-* class, written out so Tailwind generates it. */
  className: string;
  /** Value from DESIGN.md. */
  expected: string;
  /** DESIGN.md token name, e.g. "colors.canvas". */
  designName: string;
  use: string;
}) {
  const [ref, raw] = useComputed<HTMLDivElement>(
    (el) =>
      `${getComputedStyle(el).backgroundColor}|${getComputedStyle(
        document.documentElement,
      )
        .getPropertyValue(`--${cssVar}`)
        .trim()}`,
  );
  const [resolved, rootValue] = raw.split("|");

  return (
    <div className="flex min-w-0 gap-4 py-4">
      {/* Checkerboard behind the swatch so translucent tokens show as such. */}
      <div className="size-14 shrink-0 overflow-hidden rounded-md border bg-[repeating-conic-gradient(var(--muted)_0_25%,var(--card)_0_50%)] bg-size-[12px_12px]">
        <div ref={ref} className={cn("size-full", className)} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <span className="font-mono text-xs font-medium">{token}</span>
          <span className="font-mono text-xs text-muted-foreground">
            {className} · {`{${designName}}`}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">{use}</p>
        {raw && (
          <Readout
            rows={[
              [`--${cssVar}`, rootValue || "(not set)"],
              [
                className,
                resolved,
                <Check
                  key="c"
                  ok={sameColor(resolved, expected)}
                  expected={expected}
                />,
              ],
            ]}
          />
        )}
      </div>
    </div>
  );
}

// ── Typography ──────────────────────────────────────────────────────────────

export function FontSample({
  token,
  className,
  family,
  children,
}: {
  token: string;
  className: string;
  /** Family name from DESIGN.md, e.g. "Inter". */
  family: string;
  children: ReactNode;
}) {
  const [ref, raw] = useComputed<HTMLParagraphElement>(
    (el) =>
      `${getComputedStyle(el).fontFamily}|${document.fonts?.check(
        `16px "${family}"`,
      )}`,
  );
  const [stack, loaded] = raw.split("|");
  const first = stack?.split(",")[0]?.replaceAll(/["']/g, "").trim() ?? "";

  return (
    <div className="flex flex-col gap-3 border-t py-6 first:border-t-0">
      <Meta token={token} className={className} note={`DESIGN.md: ${family}`} />
      <p ref={ref} className={cn(className, "text-2xl")}>
        {children}
      </p>
      {raw && (
        <Readout
          rows={[
            [
              "font-family",
              first,
              <Check
                key="f"
                ok={first.toLowerCase().includes(family.toLowerCase())}
                expected={family}
              />,
            ],
            [
              "loaded",
              loaded === "true" ? "yes" : "no",
              <Check key="l" ok={loaded === "true"} expected="loaded" />,
            ],
          ]}
        />
      )}
    </div>
  );
}

export function TypeSample({
  token,
  className,
  sampleClassName,
  expected,
  lineHeight,
  letterSpacing,
  family,
  weight = 400,
  children,
}: {
  token: string;
  className: string;
  sampleClassName?: string;
  expected: Expected;
  /** Unitless, as in DESIGN.md. */
  lineHeight: number;
  /** In em, as in DESIGN.md. */
  letterSpacing: number;
  /** Family name from DESIGN.md. */
  family: string;
  weight?: number;
  children: ReactNode;
}) {
  const desktop = useDesktop();
  const [ref, raw] = useComputed<HTMLDivElement>((el) => {
    const s = getComputedStyle(el);
    return `${s.fontSize}|${s.lineHeight}|${s.letterSpacing}|${s.fontFamily}|${s.fontWeight}`;
  });
  const [fs, lh, ls, ff, fw] = raw.split("|");
  const size = px(fs);
  const want = desktop ? expected.desktop : expected.mobile;
  const ratio = size ? px(lh) / size : 0;
  const em = size ? px(ls) / size : 0;
  const first = ff?.split(",")[0]?.replaceAll(/["']/g, "").trim() ?? "";

  return (
    <div className="flex flex-col gap-3 border-t py-6 first:border-t-0">
      <Meta
        token={token}
        className={cn(className, sampleClassName)}
        note={
          expected.mobile === expected.desktop
            ? `all widths: ${expected.mobile}px`
            : breakpoints(expected)
        }
      />
      <div ref={ref} className={cn(className, sampleClassName)}>
        {children}
      </div>
      {raw && (
        <Readout
          rows={[
            [
              "font-weight",
              fw,
              <Check
                key="fw"
                ok={Number(fw) === weight}
                expected={`${weight}`}
              />,
            ],
            [
              "font-family",
              first,
              <Check
                key="ff"
                ok={first.toLowerCase().includes(family.toLowerCase())}
                expected={family}
              />,
            ],
            [
              "font-size",
              `${round(size)}px`,
              <Check
                key="fs"
                ok={Math.abs(size - want) < 0.5}
                expected={`${want}px`}
              />,
            ],
            [
              "line-height",
              `${round(ratio)} (${round(px(lh))}px)`,
              <Check
                key="lh"
                ok={Math.abs(ratio - lineHeight) < 0.01}
                expected={`${lineHeight}`}
              />,
            ],
            [
              "letter-spacing",
              `${round(em, 3)}em (${round(px(ls))}px)`,
              <Check
                key="ls"
                ok={Math.abs(em - letterSpacing) < 0.002}
                expected={`${letterSpacing}em`}
              />,
            ],
          ]}
        />
      )}
    </div>
  );
}

// ── Spacing & layout ────────────────────────────────────────────────────────

export function SpacingSample({
  token,
  className,
  property,
  measureFirstChild = false,
  expected,
  children,
}: {
  token: string;
  className: string;
  property: "padding-left" | "padding-top" | "row-gap" | "margin-bottom";
  /** Tailwind v4 space-y-* puts margin-bottom on every child but the last,
      so measure the first one. */
  measureFirstChild?: boolean;
  expected: Expected;
  children: ReactNode;
}) {
  const desktop = useDesktop();
  const [ref, raw] = useComputed<HTMLDivElement>((el) => {
    const target = measureFirstChild ? el.firstElementChild : el;
    return target ? getComputedStyle(target).getPropertyValue(property) : "";
  });
  const value = px(raw);
  const want = desktop ? expected.desktop : expected.mobile;

  return (
    <div className="flex flex-col gap-3">
      <Meta token={token} className={className} note={breakpoints(expected)} />
      {/* The accent fill is the measured space. */}
      <div ref={ref} className={cn(className, "rounded-md bg-accent")}>
        {children}
      </div>
      {raw && (
        <Readout
          rows={[
            [
              measureFirstChild ? `${property} (first child)` : property,
              `${round(value)}px`,
              <Check
                key="v"
                ok={Math.abs(value - want) < 0.5}
                expected={`${want}px`}
              />,
            ],
          ]}
        />
      )}
    </div>
  );
}

export function ContainerSample() {
  const desktop = useDesktop();
  const available = useSyncExternalStore(
    subscribeResize,
    () => document.documentElement.clientWidth,
    () => 0,
  );
  const [ref, raw] = useComputed<HTMLDivElement>((el) => {
    const s = getComputedStyle(el);
    return `${s.width}|${s.paddingLeft}|${s.paddingRight}|${s.boxSizing}|${s.maxWidth}`;
  });
  const [w, pl, pr, boxSizing, maxWidth] = raw.split("|");
  const content = px(w);
  const padX = desktop ? 24 : 20;
  const wantContent = Math.min(1200, available - 2 * padX);

  return (
    // Accent = page-x padding, card = the content box capped by max-w-page.
    <div
      ref={ref}
      className="mx-auto box-content max-w-page bg-accent px-page-x py-4"
    >
      <div className="flex flex-col gap-3 rounded-md border bg-card p-4">
        <Meta
          token="container-page + page-x"
          className="mx-auto box-content max-w-page px-page-x"
          note={breakpoints({ mobile: 20, desktop: 24 })}
        />
        {raw && (
          <Readout
            rows={[
              [
                "max-width",
                maxWidth,
                <Check key="m" ok={px(maxWidth) === 1200} expected="1200px" />,
              ],
              [
                "content width",
                `${round(content)}px`,
                <Check
                  key="w"
                  ok={Math.abs(content - wantContent) < 0.5}
                  expected={`${wantContent}px`}
                />,
              ],
              [
                "padding-x",
                `${round(px(pl))}px / ${round(px(pr))}px`,
                <Check
                  key="p"
                  ok={
                    Math.abs(px(pl) - padX) < 0.5 &&
                    Math.abs(px(pr) - padX) < 0.5
                  }
                  expected={`${padX}px`}
                />,
              ],
              [
                "box-sizing",
                boxSizing,
                <Check
                  key="b"
                  ok={boxSizing === "content-box"}
                  expected="content-box"
                />,
              ],
            ]}
          />
        )}
      </div>
    </div>
  );
}

function describe(el: Element) {
  const classes = [...el.classList].slice(0, 4).join(".");
  return `${el.tagName.toLowerCase()}${classes ? `.${classes}` : ""}`;
}

/** Flags horizontal page overflow and names the outermost elements causing it. */
export function OverflowCheck() {
  const raw = useSyncExternalStore(
    subscribeResize,
    () => {
      const doc = document.documentElement;
      const limit = doc.clientWidth + 0.5;
      const culprits: string[] = [];
      if (doc.scrollWidth > doc.clientWidth) {
        for (const el of document.body.querySelectorAll("*")) {
          const parent = el.parentElement;
          if (
            el.getBoundingClientRect().right > limit &&
            parent &&
            parent.getBoundingClientRect().right <= limit
          ) {
            culprits.push(describe(el));
            if (culprits.length === 3) break;
          }
        }
      }
      return `${doc.scrollWidth}|${doc.clientWidth}|${culprits.join(" , ")}`;
    },
    () => "",
  );
  if (!raw) return null;
  const [scroll, client, culprits] = raw.split("|");
  const ok = Number(scroll) <= Number(client);
  return (
    <Readout
      rows={[
        [
          "page scrollWidth",
          `${scroll}px (viewport ${client}px)`,
          <Check key="o" ok={ok} expected="no horizontal overflow" />,
        ],
        ...(culprits ? [["overflowing", culprits] as [string, string]] : []),
      ]}
    />
  );
}

// ── Radius & shadow ─────────────────────────────────────────────────────────

export function RadiusSample({
  className,
  expected,
}: {
  className: string;
  /** px from DESIGN.md, or null when DESIGN.md doesn't define it. */
  expected: number | null;
}) {
  const [ref, raw] = useComputed<HTMLDivElement>(
    (el) => getComputedStyle(el).borderTopLeftRadius,
  );
  const value = px(raw);
  const shown = value > 9999 ? "≥ 9999px (full)" : `${round(value)}px`;

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={ref}
        className={cn("h-16 w-full border bg-accent shadow-card", className)}
      />
      <div className="flex flex-col font-mono text-xs">
        <span className="font-medium">{className}</span>
        <span className="text-muted-foreground">{raw ? shown : "…"}</span>
        {raw &&
          (expected === null ? (
            <span className="text-muted-foreground">
              shadcn only · not for app code
            </span>
          ) : (
            <Check
              ok={
                expected >= 9999
                  ? value >= 9999
                  : Math.abs(value - expected) < 0.5
              }
              expected={`${expected}px`}
            />
          ))}
      </div>
    </div>
  );
}

export function ShadowSample({
  token,
  className,
  expected,
  use,
}: {
  token: string;
  className: string;
  /** Computed form, e.g. "rgba(0, 0, 0, 0.03) 0px 1px 2px 0px". */
  expected: string;
  use: string;
}) {
  const [ref, raw] = useComputed<HTMLDivElement>(
    (el) => getComputedStyle(el).boxShadow,
  );
  return (
    <div className="flex flex-col gap-3">
      <div
        ref={ref}
        className={cn(
          "flex h-20 items-center justify-center rounded-lg border bg-card text-sm",
          className,
        )}
      >
        {use}
      </div>
      <Meta token={token} className={className} />
      {raw && (
        <Readout
          rows={[
            // Tailwind v4 composes box-shadow with empty ring / inset layers
            // in front; the token is the last layer.
            [
              "box-shadow (last layer)",
              raw
                .split(/,(?![^(]*\))/)
                .at(-1)
                ?.trim() ?? "",
              <Check key="s" ok={raw.endsWith(expected)} expected={expected} />,
            ],
          ]}
        />
      )}
    </div>
  );
}

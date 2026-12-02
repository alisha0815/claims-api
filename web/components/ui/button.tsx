import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-sm border border-transparent bg-clip-padding text-body-strong font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // DESIGN.md button-primary
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-hover",
        // DESIGN.md button-secondary
        outline:
          "border-hairline-control bg-card text-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        // DESIGN.md button-ghost
        ghost:
          "text-foreground hover:bg-accent aria-expanded:bg-accent dark:hover:bg-muted/50",
        // DESIGN.md button-danger: outline only, never filled
        destructive:
          "border-danger-border bg-card text-destructive hover:bg-danger-soft aria-expanded:bg-danger-soft",
        // DESIGN.md button-link
        link: "text-primary underline-offset-4 hover:text-primary-hover hover:underline",
      },
      // DESIGN.md: every button is 44px high on every screen size (touch target).
      // Only icon size and padding differ between sizes.
      size: {
        default:
          "h-11 gap-2 px-[18px] has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

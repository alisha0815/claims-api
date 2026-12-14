import Link from "next/link";
import { Suspense, type ReactNode } from "react";

type AuthSwitchLinkProps = {
  href: "/login" | "/signup";
  next: Promise<string | undefined>;
  children: ReactNode;
};

const className = "text-foreground underline underline-offset-4";

const LinkWithNext = async ({ href, next, children }: AuthSwitchLinkProps) => {
  const value = await next;
  const target = value
    ? `${href}?${new URLSearchParams({ next: value })}`
    : href;

  return (
    <Link href={target} className={className}>
      {children}
    </Link>
  );
};

export const AuthSwitchLink = (props: AuthSwitchLinkProps) => (
  <Suspense
    fallback={
      <Link href={props.href} className={className}>
        {props.children}
      </Link>
    }
  >
    <LinkWithNext {...props} />
  </Suspense>
);

"use client";

import { use } from "react";

export const NextField = ({ next }: { next: Promise<string | undefined> }) => {
  const value = use(next);

  if (!value) {
    return null;
  }
  return <input type="hidden" name="next" value={value} />;
};

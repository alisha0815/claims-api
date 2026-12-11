import { describe, expect, it } from "vitest";
import { signup } from "./actions";

const submit = (fields: Record<string, string>) => {
  const formData = new FormData();
  for (const [name, value] of Object.entries(fields)) {
    formData.set(name, value);
  }
  return signup({ username: "" }, formData);
};

describe("signup", () => {
  it.each([
    ["empty", ""],
    ["7 characters", "1234567"],
  ])("rejects a password that is %s", async (_label, password) => {
    const state = await submit({ username: "bob", password });

    expect(state.fieldErrors?.password).toEqual(["Use at least 8 characters."]);
    expect(state.username).toBe("bob");
  });

  it("accepts a password of 8 characters", async () => {
    const state = await submit({ username: "bob", password: "12345678" });

    expect(state.fieldErrors).toBeUndefined();
    expect(state.username).toBe("bob");
  });

  it("rejects a blank username and keeps what was typed", async () => {
    const state = await submit({ username: "   ", password: "12345678" });

    expect(state.fieldErrors?.username).toEqual(["Enter a username"]);
    expect(state.username).toBe("   ");
  });
});

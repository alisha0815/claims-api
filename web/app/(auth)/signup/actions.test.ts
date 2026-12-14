import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { signup } from "./actions";

// Next.js resolves this package itself; outside Next it does not exist
vi.mock("server-only", () => ({}));

// The real redirect throws to stop the action, so the mock does too
vi.mock("next/navigation", () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`NEXT_REDIRECT ${url}`);
  }),
}));

// createSession reads cookies() from next/headers, which only exists inside a Next request
const cookieSet = vi.fn();
vi.mock("next/headers", () => ({
  cookies: async () => ({ set: cookieSet }),
}));

const fetchMock = vi.fn<typeof fetch>();

const tokens = {
  accessToken: "access",
  expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  refreshToken: "refresh",
};

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  fetchMock.mockReset();
  cookieSet.mockReset();
});

const submit = (fields: Record<string, string>) => {
  const formData = new FormData();
  for (const [name, value] of Object.entries(fields)) {
    formData.set(name, value);
  }
  return signup({ username: "" }, formData);
};

describe("signup validation", () => {
  it.each([
    ["empty", ""],
    ["7 characters", "1234567"],
  ])("rejects a password that is %s", async (_label, password) => {
    const state = await submit({ username: "bob", password });

    expect(state.fieldErrors?.password).toEqual(["Use at least 8 characters."]);
    expect(state.username).toBe("bob");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a blank username and keeps what was typed", async () => {
    const state = await submit({ username: "   ", password: "12345678" });

    expect(state.fieldErrors?.username).toEqual(["Enter a username"]);
    expect(state.username).toBe("   ");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a username over 50 characters", async () => {
    const state = await submit({
      username: "a".repeat(51),
      password: "12345678",
    });

    expect(state.fieldErrors?.username).toEqual([
      "Use 50 characters or fewer.",
    ]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("signup register call", () => {
  it("posts the trimmed username, saves the session, and redirects to / on 201", async () => {
    fetchMock.mockResolvedValue(Response.json(tokens, { status: 201 }));

    await expect(
      submit({ username: " bob ", password: "12345678" }),
    ).rejects.toThrow(/^NEXT_REDIRECT \/$/);

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("http://api.test/api/auth/register");
    expect(JSON.parse(String(init?.body))).toEqual({
      username: "bob",
      password: "12345678",
    });
    expect(cookieSet).toHaveBeenCalledWith(
      "access_token",
      "access",
      expect.anything(),
    );
    expect(cookieSet).toHaveBeenCalledWith(
      "refresh_token",
      "refresh",
      expect.anything(),
    );
  });

  it("shows a generic error when the 201 body has no tokens", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockResolvedValue(Response.json({ id: 1 }, { status: 201 }));

    const state = await submit({ username: "bob", password: "12345678" });

    expect(state).toEqual({
      error: "Something went wrong. Try again.",
      username: "bob",
    });
    expect(cookieSet).not.toHaveBeenCalled();
  });

  it("shows a generic error and keeps the username on a non-201 status", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));

    const state = await submit({ username: "bob", password: "12345678" });

    expect(state).toEqual({
      error: "Something went wrong. Try again.",
      username: "bob",
    });
  });

  it("shows a username error when the username is taken (409)", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 409 }));

    const state = await submit({ username: "alice", password: "12345678" });

    expect(state).toEqual({
      fieldErrors: { username: ["That username is taken."] },
      username: "alice",
    });
  });

  it("shows a generic error when the API cannot be reached", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));

    const state = await submit({ username: "bob", password: "12345678" });

    expect(state).toEqual({
      error: "Something went wrong. Try again.",
      username: "bob",
    });
  });

  it("redirects to next after signup", async () => {
    fetchMock.mockResolvedValue(Response.json(tokens, { status: 201 }));

    await expect(
      submit({
        username: "bob",
        password: "12345678",
        next: "/claims?status=open",
      }),
    ).rejects.toThrow(/^NEXT_REDIRECT \/claims\?status=open$/);
  });

  it("ignores a next that points to another site", async () => {
    fetchMock.mockResolvedValue(Response.json(tokens, { status: 201 }));

    await expect(
      submit({ username: "bob", password: "12345678", next: "//evil.com" }),
    ).rejects.toThrow(/^NEXT_REDIRECT \/$/);
  });
});

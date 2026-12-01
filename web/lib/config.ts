import "server-only";

export const getApiBaseUrl = (): string => {
  const url = process.env.API_BASE_URL;

  if (!url) {
    throw new Error("Missing environment variable: API_BASE_URL");
  }

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`Invalid API_BASE_URL: "${url}" is not a valid URL`);
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(
      `Invalid API_BASE_URL: "${url}" must start with http:// or https://`,
    );
  }

  return url.replace(/\/$/, "");
};

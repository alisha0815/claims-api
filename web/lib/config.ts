import "server-only";

export const getApiBaseUrl = ():string => {
    const url = process.env.API_BASE_URL;

    if(!url) {
        throw new Error("Missing environment variable: API_BASE_URL");
    }

    return url.replace(/\/$/, "");
}
const FALLBACK_API_URL = "https://jsonplaceholder.typicode.com";

const envApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
const hasEnvApiUrl = typeof envApiUrl === "string" && envApiUrl.length > 0;

export const IS_DEMO_MODE = !hasEnvApiUrl;
export const API_BASE_URL = hasEnvApiUrl ? envApiUrl : FALLBACK_API_URL;

if (IS_DEMO_MODE) {
  console.info("Running in demo mode");
}


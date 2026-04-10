import type { NextConfig } from "next";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
  {
    protocol: "https",
    hostname: "images.unsplash.com",
  },
];

const apiBase = process.env.NEXT_PUBLIC_API_URL;
if (apiBase) {
  try {
    const apiUrl = new URL(apiBase);
    remotePatterns.push({
      protocol: (apiUrl.protocol.replace(":", "") as "http" | "https"),
      hostname: apiUrl.hostname,
      port: apiUrl.port || undefined,
      pathname: "/**",
    });
  } catch {
    // Ignore invalid env values; we keep known-safe defaults.
  }
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns,
  },
};

export default nextConfig;

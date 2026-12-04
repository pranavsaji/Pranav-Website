import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The MCP server reads posts and the writing guide from disk at request time.
  outputFileTracingIncludes: {
    "/api/mcp": ["./content/blog/**/*", "./workflows/**/*"],
  },
};

export default nextConfig;

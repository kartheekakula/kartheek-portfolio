/**
 * Resolves the canonical deployment URL without hardcoding an unverified custom domain.
 * Prefers NEXT_PUBLIC_SITE_URL, then Vercel deployment env vars, falling back to localhost.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

export function getSiteHostLabel(): string {
  try {
    const host = new URL(getSiteUrl()).host;
    return host === "localhost:3000" ? "KARTHEEK AKULA" : host.toUpperCase();
  } catch {
    return "KARTHEEK AKULA";
  }
}


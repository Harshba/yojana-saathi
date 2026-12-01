/**
 * Build a public asset URL for both hosting targets:
 * - GitHub Pages serves the Vite build beneath /yojana-saathi/.
 * - The Next.js app (including Render) serves assets from the domain root.
 */
export function publicAsset(path: string) {
  const pathname = typeof window === "undefined" ? "" : window.location.pathname;
  const basePath = pathname === "/yojana-saathi" || pathname.startsWith("/yojana-saathi/")
    ? "/yojana-saathi/"
    : "/";

  return `${basePath}${path.replace(/^\/+/, "")}`;
}

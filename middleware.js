import { next, rewrite } from "@vercel/functions";

/**
 * SPA fallback for React Router: serve `index.html` for app routes.
 * Skips Vite chunks under `/assets/` and other static files (paths with a file extension).
 * See: https://vercel.com/docs/functions/edge-middleware
 */
export default function middleware(request) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (pathname.startsWith("/assets/")) {
    return next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const last = segments[segments.length - 1] ?? "";
  if (last.includes(".")) {
    return next();
  }

  return rewrite(new URL("/index.html", request.url));
}

export const config = {
  matcher: "/:path*",
};

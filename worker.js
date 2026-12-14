// Kuiper-Darkstar Racing — static site worker for Freebuff hosting.
// It serves the files in ./public and adds security headers to every answer.
// The headers must match the CSP meta tags in public/index.html and public/wip.html.

const CSP = [
  "default-src 'self'",
  "base-uri 'none'",
  "object-src 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self' https://cloudflareinsights.com",
].join("; ");

const SECURITY_HEADERS = {
  "Content-Security-Policy": CSP,
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), serial=(), midi=(), interest-cohort=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Strict-Transport-Security": "max-age=31536000",
};

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    try {
      // Keep the original status, body and headers, then add the security headers.
      const hardened = new Response(response.body, response);
      for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
        hardened.headers.set(name, value);
      }
      return hardened;
    } catch {
      // If the copy fails, still serve the page without the extra headers.
      return response;
    }
  },
};

import Script from "next/script";

// ─────────────────────────────────────────────────────────────────────────────
// PASTE YOUR GENERATED WIDGET BELOW
// ─────────────────────────────────────────────────────────────────────────────
// After registering this site's domain in your widget-generator project,
// you'll get a snippet that looks something like:
//
//   <script src="https://your-widget-host.com/loader.js?siteId=abc123" async></script>
//
// Copy ONLY the values into the config below. Leave WIDGET_SRC as "" to
// disable the widget entirely.
// ─────────────────────────────────────────────────────────────────────────────

const WIDGET_SRC = ""; // e.g. "https://your-widget-host.com/loader.js?siteId=abc123"
const WIDGET_STRATEGY = "afterInteractive"; // "beforeInteractive" | "afterInteractive" | "lazyOnload"
const WIDGET_ATTRS = {
  // Add any data-* or other attributes the generated snippet specified, e.g.:
  // "data-site-id": "abc123",
};

export default function Widget() {
  if (!WIDGET_SRC) return null;
  return (
    <Script
      id="external-verification-widget"
      src={WIDGET_SRC}
      strategy={WIDGET_STRATEGY}
      {...WIDGET_ATTRS}
    />
  );
}

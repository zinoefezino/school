"use client";

/**
 * PreviewBranding — drop-in for each Zee Web Studio concept/sample site
 * (school, solar, gym, hotel). Lets zeewebstudio.com rebrand this live
 * site inside its preview frame: business name, city and brand colour
 * change on the real website, with no reload.
 *
 * SETUP (per concept site — 3 steps, see README.md):
 *   1. Copy this file into the project (e.g. components/PreviewBranding.tsx)
 *   2. Edit the CONFIG below: your site's original business name and
 *      original accent colour.
 *   3. Add <PreviewBranding /> once in app/layout.tsx.
 * That is all. No marking elements, no CSS changes.
 *
 * How it works:
 *   - Branding arrives as URL params on load
 *     (?name=PowerHouse+Gym&city=Warri&color=%23c6873a&font=Archivo)
 *     and then as postMessage
 *     { type: "zee-preview", name, city, color, font } from
 *     zeewebstudio.com on every change. Only zeewebstudio.com (plus
 *     localhost / Vercel previews for testing) is accepted.
 *   - Font: only the allowlisted families in ALLOWED_FONTS below are
 *     accepted. The chosen Google Font is loaded on demand and applied
 *     to headings and body by overriding this site's next/font CSS
 *     variables (--font-jakarta / --font-inter, see app/layout.tsx and
 *     app/globals.css). An empty, missing or unlisted font removes the
 *     override and restores the site's default fonts.
 *   - Name/city: every text occurrence of CONFIG.originalNames /
 *     CONFIG.originalCity on the page (and the document title) is
 *     replaced with the visitor's name/city. Originals are remembered,
 *     so clearing restores them, and it re-applies after navigation.
 *   - Colour: elements currently using CONFIG.accentColor (background,
 *     text or border) are found automatically and switched to the
 *     visitor's colour. CSS variables are also set on <html>:
 *     --preview-brand, --preview-brand-dark, --preview-brand-soft,
 *     --preview-on-brand.
 *   - On mount it posts { type: "zee-preview-ready" } to the parent so
 *     zeewebstudio.com can answer with the current branding.
 */

// ─────────────────────────────────────────────────────────────────────
// CONFIG — edit these three lines for THIS concept site, then deploy.
// ─────────────────────────────────────────────────────────────────────
const CONFIG = {
  // The business name exactly as it appears on this site today.
  // Add variants if the site uses more than one form, e.g.
  // ["Forge Gym", "Forge"] — longest first.
  originalNames: ["Fairview Academy"],
  // The city exactly as it appears on this site today ("" if none).
  originalCity: "Warri",
  // This site's main accent colour today, as hex — the colour used for
  // buttons, highlights and accent headings. Elements using it switch
  // to the visitor's chosen colour in the preview.
  accentColor: "#1d4ed8",
};
// ─────────────────────────────────────────────────────────────────────

import { useEffect } from "react";

type Branding = { name: string; city: string; color: string; font: string };

// The only font families the customiser may switch this site to.
// Keys are the canonical family names; anything else (including an
// empty/missing font) means "site default" and clears the override.
// `stack` is the font-family value applied while the font is active.
const ALLOWED_FONTS: Record<string, { href: string; stack: string }> = {
  Inter: {
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400..800;1,400..800&display=swap",
    stack: "'Inter', Arial, Helvetica, sans-serif",
  },
  "Plus Jakarta Sans": {
    href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400..800;1,400..800&display=swap",
    stack: "'Plus Jakarta Sans', Arial, Helvetica, sans-serif",
  },
  "Playfair Display": {
    href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..800;1,400..800&display=swap",
    stack: "'Playfair Display', Georgia, 'Times New Roman', serif",
  },
  Archivo: {
    href: "https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400..800;1,400..800&display=swap",
    stack: "'Archivo', Arial, Helvetica, sans-serif",
  },
};

// Match a requested font against the allowlist, tolerating case and
// separator differences ("playfair-display", "Playfair+Display").
// Returns the canonical family name, or "" for default/invalid.
function cleanFont(value: unknown): string {
  if (typeof value !== "string") return "";
  const wanted = value
    .trim()
    .toLowerCase()
    .replace(/[+_-]+/g, " ")
    .replace(/\s+/g, " ");
  if (!wanted) return "";
  for (const family of Object.keys(ALLOWED_FONTS)) {
    if (family.toLowerCase() === wanted) return family;
  }
  return "";
}

const ALLOWED_ORIGINS = new Set([
  "https://www.zeewebstudio.com",
  "https://zeewebstudio.com",
]);

function isAllowedOrigin(origin: string) {
  if (ALLOWED_ORIGINS.has(origin)) return true;
  try {
    const { protocol, hostname } = new URL(origin);
    if (
      (hostname === "localhost" || hostname === "127.0.0.1") &&
      (protocol === "http:" || protocol === "https:")
    ) {
      return true;
    }
    // Vercel preview deployments of zeewebstudio.com, for testing
    // before merge. Branding-only messages, so the risk is cosmetic;
    // remove this block if you want production origins only.
    if (protocol === "https:" && hostname.endsWith(".vercel.app")) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

const HEX = /^#[0-9a-fA-F]{6}$/;

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function parseBranding(raw: {
  name?: unknown;
  city?: unknown;
  color?: unknown;
  font?: unknown;
}): Branding {
  const color = clean(raw.color, 7);
  return {
    name: clean(raw.name, 80),
    city: clean(raw.city, 60),
    color: HEX.test(color) ? color.toLowerCase() : "",
    font: cleanFont(raw.font),
  };
}

function hexToRgb(hex: string): [number, number, number] | null {
  if (!HEX.test(hex)) return null;
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [
    number,
    number,
    number,
  ];
}

function shade(hex: string, factor: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  return (
    "#" +
    rgb
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v * factor)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

function onBrandColour(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return "#f2eee3";
  const [r, g, b] = rgb.map((v) => v / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55 ? "#17231c" : "#f2eee3";
}

const HELPER_STYLE_ID = "zee-preview-branding-helpers";
const HELPER_CSS = `
[data-zee-accent~="bg"]{background-color:var(--preview-brand)!important;color:var(--preview-on-brand)!important}
[data-zee-accent~="text"]{color:var(--preview-brand)!important}
[data-zee-accent~="border"]{border-color:var(--preview-brand)!important}
[data-preview-brand-bg]{background-color:var(--preview-brand)!important;color:var(--preview-on-brand)!important}
[data-preview-brand-text]{color:var(--preview-brand)!important}
[data-preview-brand-border]{border-color:var(--preview-brand)!important}
`;

const FONT_LINK_ID = "zee-preview-font";
const FONT_STYLE_ID = "zee-preview-font-style";
// Belt and braces on top of the CSS-variable override in applyFont:
// guarantees headings/body actually switch even if a future edit adds
// font-family rules that no longer read those variables. break-word
// keeps long headings wrapping inside a narrow phone screen instead
// of pushing sideways in a wider display face.
const FONT_CSS = `
html[data-zee-preview-font] body,
html[data-zee-preview-font] h1,
html[data-zee-preview-font] h2,
html[data-zee-preview-font] h3,
html[data-zee-preview-font] h4,
html[data-zee-preview-font] h5,
html[data-zee-preview-font] h6{font-family:var(--preview-font)!important;overflow-wrap:break-word}
`;

export default function PreviewBranding() {
  useEffect(() => {
    let current: Branding = { name: "", city: "", color: "", font: "" };
    let applying = false;
    const originalTitle = document.title;
    // Original text of every text node we have touched, so a new
    // branding always replaces from the original, never stacks.
    const originalText = new WeakMap<Text, string>();

    function replaceInText(original: string, branding: Branding): string {
      let next = original;
      if (branding.name) {
        for (const name of CONFIG.originalNames) {
          if (name) next = next.split(name).join(branding.name);
        }
      }
      if (branding.city && CONFIG.originalCity) {
        next = next.split(CONFIG.originalCity).join(branding.city);
      }
      return next;
    }

    function applyText(branding: Branding) {
      // Explicit markers first (optional; automatic replacement below
      // covers unmarked sites).
      document
        .querySelectorAll<HTMLElement>("[data-preview-name]")
        .forEach((el) => {
          if (el.dataset.previewOriginal === undefined) {
            el.dataset.previewOriginal = el.textContent ?? "";
          }
          const next = branding.name || el.dataset.previewOriginal;
          if (el.textContent !== next) el.textContent = next;
        });
      document
        .querySelectorAll<HTMLElement>("[data-preview-city]")
        .forEach((el) => {
          if (el.dataset.previewOriginal === undefined) {
            el.dataset.previewOriginal = el.textContent ?? "";
          }
          const next = branding.city || el.dataset.previewOriginal;
          if (el.textContent !== next) el.textContent = next;
        });

      // Automatic: replace original name/city wherever they appear.
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode(node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            const tag = parent.tagName;
            if (
              tag === "SCRIPT" ||
              tag === "STYLE" ||
              tag === "TEXTAREA" ||
              tag === "INPUT" ||
              tag === "NOSCRIPT"
            ) {
              return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
          },
        },
      );
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const text = node as Text;
        if (!originalText.has(text)) originalText.set(text, text.data);
        const next = replaceInText(originalText.get(text) ?? "", branding);
        if (text.data !== next) text.data = next;
      }

      document.title = replaceInText(originalTitle, branding);
    }

    // Find elements using the original accent colour and tag them so
    // the helper CSS can switch them to the visitor's colour. Runs
    // before the variables change, and only tags each element once.
    function tagAccentElements() {
      const accent = hexToRgb(CONFIG.accentColor);
      if (!accent) return;
      // Also match the current preview colour: elements rendered after
      // navigation may already use it via the CSS variable.
      const targets = new Set([
        `rgb(${accent[0]}, ${accent[1]}, ${accent[2]})`,
      ]);
      const currentRgb = hexToRgb(current.color);
      if (currentRgb) {
        targets.add(`rgb(${currentRgb[0]}, ${currentRgb[1]}, ${currentRgb[2]})`);
      }
      document.querySelectorAll<HTMLElement>("body *").forEach((el) => {
        if (el.dataset.zeeAccent !== undefined) return;
        const style = getComputedStyle(el);
        const kinds: string[] = [];
        if (targets.has(style.backgroundColor)) kinds.push("bg");
        if (targets.has(style.color)) kinds.push("text");
        if (
          targets.has(style.borderTopColor) ||
          targets.has(style.borderRightColor) ||
          targets.has(style.borderBottomColor) ||
          targets.has(style.borderLeftColor)
        ) {
          kinds.push("border");
        }
        if (kinds.length) el.dataset.zeeAccent = kinds.join(" ");
      });
    }

    // Load the chosen Google Font and point this site's font variables
    // at it: --font-jakarta drives headings and Tailwind's
    // font-serif/font-display, --font-inter drives body text and
    // font-sans (app/layout.tsx, app/globals.css). Inline variables on
    // <html> win over the next/font classes on the same element.
    // Empty/invalid font removes every override, restoring defaults.
    function applyFont(font: string) {
      const root = document.documentElement;
      const choice = ALLOWED_FONTS[font];
      if (!choice) {
        document.getElementById(FONT_LINK_ID)?.remove();
        document.getElementById(FONT_STYLE_ID)?.remove();
        root.removeAttribute("data-zee-preview-font");
        root.style.removeProperty("--preview-font");
        root.style.removeProperty("--font-jakarta");
        root.style.removeProperty("--font-inter");
        return;
      }
      let link = document.getElementById(
        FONT_LINK_ID,
      ) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement("link");
        link.id = FONT_LINK_ID;
        link.rel = "stylesheet";
        document.head.appendChild(link);
      }
      // Only touch href on an actual change, so re-applying after
      // navigation does not reload the font.
      if (link.getAttribute("href") !== choice.href) {
        link.setAttribute("href", choice.href);
      }
      if (!document.getElementById(FONT_STYLE_ID)) {
        const style = document.createElement("style");
        style.id = FONT_STYLE_ID;
        style.textContent = FONT_CSS;
        document.head.appendChild(style);
      }
      root.setAttribute("data-zee-preview-font", font);
      root.style.setProperty("--preview-font", choice.stack);
      root.style.setProperty("--font-jakarta", choice.stack);
      root.style.setProperty("--font-inter", choice.stack);
    }

    function apply(branding: Branding) {
      current = branding;
      applying = true;
      try {
        if (branding.color) tagAccentElements();
        applyText(branding);
        applyFont(branding.font);

        const root = document.documentElement;
        if (branding.color) {
          root.style.setProperty("--preview-brand", branding.color);
          root.style.setProperty(
            "--preview-brand-dark",
            shade(branding.color, 0.82),
          );
          root.style.setProperty("--preview-brand-soft", `${branding.color}1f`);
          root.style.setProperty(
            "--preview-on-brand",
            onBrandColour(branding.color),
          );
          if (!document.getElementById(HELPER_STYLE_ID)) {
            const style = document.createElement("style");
            style.id = HELPER_STYLE_ID;
            style.textContent = HELPER_CSS;
            document.head.appendChild(style);
          }
        }
      } finally {
        applying = false;
      }
    }

    // 1. Initial branding from URL params (first paint / direct link).
    const params = new URLSearchParams(window.location.search);
    apply(
      parseBranding({
        name: params.get("name") ?? undefined,
        city: params.get("city") ?? undefined,
        color: params.get("color") ?? undefined,
        font: params.get("font") ?? undefined,
      }),
    );

    // 2. Live updates from zeewebstudio.com.
    function onMessage(event: MessageEvent) {
      if (!isAllowedOrigin(event.origin)) return;
      if (event.data?.type !== "zee-preview") return;
      apply(parseBranding(event.data));
    }
    window.addEventListener("message", onMessage);

    // Re-apply after client-side navigation / re-renders, so branding
    // survives moving around the site. Debounced; our own writes are
    // ignored via the applying flag.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new MutationObserver(() => {
      if (applying) return;
      if (!current.name && !current.city && !current.color && !current.font)
        return;
      clearTimeout(timer);
      timer = setTimeout(() => apply(current), 120);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // 3. Tell the parent we are listening; it replies with the
    //    current branding. "*" is safe here: the message carries no
    //    data, and the parent only answers its own sample sites.
    if (window.parent !== window) {
      window.parent.postMessage({ type: "zee-preview-ready" }, "*");
    }

    return () => {
      window.removeEventListener("message", onMessage);
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return null;
}

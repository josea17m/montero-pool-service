const OPT_OUT_KEY = "mnt_notrack";
const UMAMI_OPT_OUT_KEY = "umami.disabled";
const SOURCE_KEY = "mnt_source";
const UMAMI_SCRIPT_SRC = "https://cloud.umami.is/script.js";
const PROD_DOMAINS = ["mntpoolservice.com", "www.mntpoolservice.com"];

const BOT_UA_RE =
  /HeadlessChrome|Lighthouse|Chrome-Lighthouse|PageSpeed|PTST\/|GTmetrix|Pingdom|UptimeRobot|StatusCake|Datadog|NewRelic|Googlebot|Bingbot|Baiduspider|YandexBot|DuckDuckBot|Slurp|Sogou|Exabot|ia_archiver|AhrefsBot|SemrushBot|MJ12bot|DotBot|Bytespider|PetalBot|Applebot|GPTBot|ClaudeBot|CCBot|OAI-SearchBot|PerplexityBot|Meta-ExternalAgent|crawler|spider/i;

const PRIVATE_IP_RE = /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/;

type EventProps = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    umami?: {
      track: (eventName?: string | Record<string, unknown>, eventData?: EventProps) => void;
    };
  }
}

let trackingState: {
  mode: "off" | "dev" | "prod";
  page: string;
  source: string;
} = {
  mode: "off",
  page: "/",
  source: "direct",
};

const pendingEvents: Array<{ name: string; props: EventProps }> = [];

function storageGet(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(storage: Storage, key: string, value: string): void {
  try {
    storage.setItem(key, value);
  } catch {
    // Ignore storage failures in restricted private browsing modes.
  }
}

function storageRemove(storage: Storage, key: string): void {
  try {
    storage.removeItem(key);
  } catch {
    // Ignore storage failures in restricted private browsing modes.
  }
}

function isOptedOut(): boolean {
  return (
    storageGet(window.localStorage, OPT_OUT_KEY) === "1" ||
    storageGet(window.localStorage, UMAMI_OPT_OUT_KEY) === "1"
  );
}

function isBot(): boolean {
  return Boolean(navigator.webdriver) || BOT_UA_RE.test(navigator.userAgent || "");
}

function isProductionHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (!host) return false;
  if (
    host === "localhost" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host === "[::1]" ||
    host.endsWith(".local") ||
    host.endsWith(".localhost") ||
    host.endsWith(".netlify.app") ||
    PRIVATE_IP_RE.test(host)
  ) {
    return false;
  }
  return PROD_DOMAINS.includes(host);
}

function syncOptOutFromQuery(): "disabled" | "enabled" | null {
  const url = new URL(window.location.href);
  const notrack = url.searchParams.get("notrack");
  const trackParam = url.searchParams.get("track");

  let result: "disabled" | "enabled" | null = null;
  if (notrack === "1" || notrack === "true") {
    storageSet(window.localStorage, OPT_OUT_KEY, "1");
    storageSet(window.localStorage, UMAMI_OPT_OUT_KEY, "1");
    result = "disabled";
  } else if (
    trackParam === "1" ||
    trackParam === "true" ||
    notrack === "0" ||
    notrack === "false"
  ) {
    storageRemove(window.localStorage, OPT_OUT_KEY);
    storageRemove(window.localStorage, UMAMI_OPT_OUT_KEY);
    result = "enabled";
  }

  if (result) {
    url.searchParams.delete("notrack");
    url.searchParams.delete("track");
    const clean = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(null, "", clean);
  }
  return result;
}

function classifyReferrer(referrer: string): string | null {
  if (!referrer) return null;
  try {
    const refHost = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
    const currentHost = window.location.hostname.toLowerCase().replace(/^www\./, "");
    if (!refHost || refHost === currentHost) return null;
    if (refHost.startsWith("maps.google.")) return "google_maps";
    if (refHost === "google.com" || refHost.endsWith(".google.com") || refHost.startsWith("google.")) {
      return "google";
    }
    if (refHost === "instagram.com" || refHost.endsWith(".instagram.com")) return "instagram";
    if (refHost === "facebook.com" || refHost.endsWith(".facebook.com") || refHost === "fb.com") {
      return "facebook";
    }
    if (refHost === "nextdoor.com" || refHost.endsWith(".nextdoor.com")) return "nextdoor";
    if (refHost === "yelp.com" || refHost.endsWith(".yelp.com")) return "yelp";
    if (refHost === "tiktok.com" || refHost.endsWith(".tiktok.com")) return "tiktok";
    if (refHost === "t.co" || refHost === "x.com" || refHost === "twitter.com") return "x";
    if (refHost === "bing.com" || refHost.endsWith(".bing.com")) return "bing";
    if (refHost === "duckduckgo.com") return "duckduckgo";
    return refHost.slice(0, 64);
  } catch {
    return null;
  }
}

function resolveEntrySource(): string {
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source")?.trim().toLowerCase();
  if (utmSource) {
    const normalized = utmSource.slice(0, 64);
    storageSet(window.sessionStorage, SOURCE_KEY, normalized);
    return normalized;
  }

  const existing = storageGet(window.sessionStorage, SOURCE_KEY);
  if (existing) return existing;

  const ref = classifyReferrer(document.referrer) ?? "direct";
  storageSet(window.sessionStorage, SOURCE_KEY, ref);
  return ref;
}

function showStatusToast(message: string): void {
  if (!message) return;
  const toast = document.createElement("button");
  toast.type = "button";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.className =
    "fixed top-20 left-1/2 z-[60] w-[min(calc(100vw-2rem),24rem)] -translate-x-1/2 rounded-full border border-accent bg-deep px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg";
  toast.textContent = message;
  const remove = () => toast.remove();
  toast.addEventListener("click", remove, { once: true });
  document.body.appendChild(toast);
  window.setTimeout(remove, 4500);
}

function flushPendingEvents(): void {
  if (!window.umami?.track) return;
  while (pendingEvents.length > 0) {
    const next = pendingEvents.shift();
    if (next) window.umami.track(next.name, next.props);
  }
}

function injectUmami(websiteId: string): void {
  if (document.head.querySelector(`script[src="${UMAMI_SCRIPT_SRC}"]`)) return;
  const script = document.createElement("script");
  script.defer = true;
  script.src = UMAMI_SCRIPT_SRC;
  script.dataset.websiteId = websiteId;
  script.dataset.domains = PROD_DOMAINS.join(",");
  script.onload = flushPendingEvents;
  document.head.appendChild(script);
}

export function trackEvent(name: string, extra: EventProps = {}): void {
  if (trackingState.mode === "off" || isOptedOut() || isBot()) return;
  const props: EventProps = {
    page: trackingState.page,
    source: trackingState.source,
    ...extra,
  };

  if (trackingState.mode === "dev") {
    console.info(`[analytics:dev] event:${name}`, props);
    return;
  }

  if (window.umami?.track) {
    window.umami.track(name, props);
  } else {
    pendingEvents.push({ name, props });
  }
}

function start(): void {
  const body = document.body;
  if (!body) return;

  const toggleState = syncOptOutFromQuery();
  if (toggleState === "disabled") {
    showStatusToast("Analytics disabled on this device");
  } else if (toggleState === "enabled") {
    showStatusToast("Analytics enabled on this device");
  }

  const isDev = import.meta.env.DEV;
  const previewDisabled = body.dataset.analyticsDisabled === "1";
  const websiteId = (body.dataset.umamiId ?? "").trim();
  const optedOut = isOptedOut();
  const bot = isBot();
  const prodHost = isProductionHost(window.location.hostname);

  const canSendProd = !isDev && !previewDisabled && Boolean(websiteId) && !optedOut && !bot && prodHost;
  const canLogDev = isDev && !optedOut && !bot;

  if (!canSendProd && !canLogDev) {
    trackingState.mode = "off";
    if (isDev) {
      const reason = optedOut ? "device opted out (?notrack=1)" : "bot/webdriver detected";
      console.info(`[analytics:dev] disabled (${reason})`);
    }
    return;
  }

  const page = window.location.pathname.replace(/\/$/, "") || "/";
  const source = resolveEntrySource();
  trackingState = {
    mode: canSendProd ? "prod" : "dev",
    page,
    source,
  };

  if (canSendProd) {
    injectUmami(websiteId);
  } else {
    console.info("[analytics:dev] pageview", { page, source, websiteId: websiteId || "(missing)" });
  }

  // Click tracking on any element annotated with data-track-event.
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const el = target.closest<HTMLElement>("[data-track-event]");
    if (!el) return;
    const name = el.dataset.trackEvent;
    if (!name) return;

    const props: EventProps = {};
    if (el.dataset.trackLocation) props.location = el.dataset.trackLocation;
    if (el.dataset.trackService) props.service = el.dataset.trackService;
    trackEvent(name, props);
  });

  // Track <details> openings (e.g. FAQ items) only when opened.
  document.querySelectorAll<HTMLDetailsElement>("details[data-track-open]").forEach((details) => {
    details.addEventListener("toggle", () => {
      if (!details.open) return;
      const name = details.dataset.trackOpen;
      if (!name) return;
      const props: EventProps = {};
      if (details.dataset.trackLabel) props.label = details.dataset.trackLabel;
      trackEvent(name, props);
    });
  });

  // Track key section visibility once per page load (e.g. contact section reached).
  if ("IntersectionObserver" in window) {
    const observed = document.querySelectorAll<HTMLElement>("[data-track-view]");
    if (observed.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            const name = el.dataset.trackView;
            observer.unobserve(el);
            if (name) trackEvent(name);
          }
        },
        { threshold: 0.3 },
      );
      observed.forEach((el) => observer.observe(el));
    }
  }
}

export function initAnalytics(): void {
  if (typeof window === "undefined") return;
  const doc = document as Document & { prerendering?: boolean };
  if (doc.prerendering) {
    document.addEventListener("prerenderingchange", start, { once: true });
    return;
  }
  start();
}

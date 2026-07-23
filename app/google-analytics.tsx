"use client";

import { useEffect, useRef, useState } from "react";

type AnalyticsConsent = "granted" | "denied" | null;

type GoogleAnalyticsProps = {
  measurementId?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_KEY = "davco.analytics-consent.v1";
const SCRIPT_ID = "davco-google-analytics";
const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{6,}$/;

function getStoredConsent(): AnalyticsConsent {
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    return stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    return null;
  }
}

function storeConsent(consent: Exclude<AnalyticsConsent, null>) {
  try {
    window.localStorage.setItem(CONSENT_KEY, consent);
  } catch {
    // The current-page choice still applies when storage is unavailable.
  }
}

function ensureDataLayer() {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    ((...args: unknown[]) => {
      window.dataLayer?.push(args);
    });
}

function updateGoogleConsent(analyticsStorage: "granted" | "denied") {
  ensureDataLayer();
  window.gtag?.("consent", "update", {
    analytics_storage: analyticsStorage,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

function sendPageView() {
  window.gtag?.("event", "page_view", {
    page_title: document.title,
    page_location: window.location.href,
    page_path:
      window.location.pathname + window.location.search + window.location.hash,
  });
}

function sendSafeEvent(name: string, parameters: Record<string, string>) {
  window.gtag?.("event", name, {
    ...parameters,
    transport_type: "beacon",
  });
}

function startGoogleAnalytics(measurementId: string) {
  ensureDataLayer();
  window.gtag?.("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500,
  });
  updateGoogleConsent("granted");
  window.gtag?.("js", new Date());
  window.gtag?.("config", measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      measurementId,
    )}`;
    document.head.appendChild(script);
  }

  sendPageView();
}

function removeGoogleAnalyticsCookies() {
  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0]?.trim())
    .filter((name): name is string => Boolean(name && /^_ga(?:_|$)/.test(name)));

  const hostname = window.location.hostname.replace(/^www\./, "");
  const domainSuffixes = hostname
    ? ["", `; Domain=${hostname}`, `; Domain=.${hostname}`]
    : [""];

  for (const name of cookieNames) {
    for (const domainSuffix of domainSuffixes) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domainSuffix}; SameSite=Lax`;
    }
  }
}

export default function GoogleAnalytics({
  measurementId,
}: GoogleAnalyticsProps) {
  const validMeasurementId =
    measurementId && MEASUREMENT_ID_PATTERN.test(measurementId)
      ? measurementId
      : null;
  const [consent, setConsent] = useState<AnalyticsConsent>(null);
  const [showChoices, setShowChoices] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!validMeasurementId) return;

    document.documentElement.dataset.analyticsAvailable = "true";
    const frame = window.requestAnimationFrame(() => {
      const storedConsent = getStoredConsent();
      setConsent(storedConsent);
      setShowChoices(storedConsent === null);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      delete document.documentElement.dataset.analyticsAvailable;
    };
  }, [validMeasurementId]);

  useEffect(() => {
    if (!validMeasurementId || consent !== "granted" || startedRef.current) {
      return;
    }

    startedRef.current = true;
    startGoogleAnalytics(validMeasurementId);
  }, [consent, validMeasurementId]);

  useEffect(() => {
    if (!validMeasurementId) return;

    const openChoices = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const control = target?.closest<HTMLElement>("[data-analytics-settings]");
      if (!control) return;

      event.preventDefault();
      setShowChoices(true);
    };

    document.addEventListener("click", openChoices);
    return () => document.removeEventListener("click", openChoices);
  }, [validMeasurementId]);

  useEffect(() => {
    if (!validMeasurementId || consent !== "granted") return;

    const trackClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        sendSafeEvent("generate_lead", { method: "phone" });
      } else if (href.startsWith("mailto:")) {
        sendSafeEvent("generate_lead", { method: "email" });
      } else if (href === "#contact") {
        sendSafeEvent("select_content", {
          content_type: "project_cta",
          item_id: "contact",
        });
      } else if (href.startsWith("#")) {
        sendSafeEvent("select_content", {
          content_type: "site_section",
          item_id: href.slice(1) || "top",
        });
      } else if (href.includes("cslb.ca.gov/")) {
        sendSafeEvent("outbound_click", { destination: "cslb" });
      }
    };

    const trackFormSubmit = (event: SubmitEvent) => {
      const form = event.target instanceof HTMLFormElement ? event.target : null;
      if (!form?.matches(".contact-form")) return;
      sendSafeEvent("generate_lead", { method: "project_form" });
    };

    document.addEventListener("click", trackClick);
    document.addEventListener("submit", trackFormSubmit);
    return () => {
      document.removeEventListener("click", trackClick);
      document.removeEventListener("submit", trackFormSubmit);
    };
  }, [consent, validMeasurementId]);

  if (!validMeasurementId || !showChoices) return null;

  const acceptAnalytics = () => {
    storeConsent("granted");
    setConsent("granted");
    setShowChoices(false);
  };

  const continueWithoutAnalytics = () => {
    const withdrawing = consent === "granted";
    storeConsent("denied");
    updateGoogleConsent("denied");
    removeGoogleAnalyticsCookies();
    setConsent("denied");
    setShowChoices(false);

    if (withdrawing) window.location.reload();
  };

  return (
    <section
      className="analytics-consent"
      role="region"
      aria-labelledby="analytics-consent-title"
    >
      <div>
        <p className="analytics-consent-eyebrow">Privacy choices</p>
        <h2 id="analytics-consent-title">Help us improve the site?</h2>
        <p>
          With your permission, Davco uses Google Analytics to understand which
          pages and contact options are useful. We do not use it for advertising,
          and the Google tag stays off unless you accept.{" "}
          <a href="/privacy/">Privacy Notice</a>
        </p>
      </div>
      <div className="analytics-consent-actions">
        <button type="button" onClick={acceptAnalytics}>
          Accept analytics
        </button>
        <button
          className="analytics-consent-secondary"
          type="button"
          onClick={continueWithoutAnalytics}
        >
          Continue without analytics
        </button>
      </div>
    </section>
  );
}

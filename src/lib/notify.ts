export type PortfolioTrackEvent =
  | "visit"
  | "cv_preview"
  | "cv_download"
  | "project_open"
  | "contact_click";

const SESSION_PREFIX = "vj_notify_v1:";

function isLocalhost(): boolean {
  if (typeof window === "undefined") return true;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
}

export function trackPortfolioEvent(event: PortfolioTrackEvent, detail = "") {
  if (typeof window === "undefined") return;

  // Jangan kirim notifikasi saat testing lokal kecuali diaktifkan lewat NEXT_PUBLIC_NOTIFY_DEV=true
  if (isLocalhost() && process.env.NEXT_PUBLIC_NOTIFY_DEV !== "true") {
    return;
  }

  const dedupeKey = `${SESSION_PREFIX}${event}:${detail}`;
  try {
    if (window.sessionStorage.getItem(dedupeKey)) {
      return;
    }
    window.sessionStorage.setItem(dedupeKey, "1");
  } catch {
    // Abaikan jika sessionStorage diblokir browser private mode
  }

  const payload = JSON.stringify({
    event,
    detail,
    path: `${window.location.pathname}${window.location.hash}`,
    referrer: document.referrer || "Langsung (Direct)",
  });

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon("/api/notify", blob)) {
        return;
      }
    }
  } catch {
    // Lanjut ke fallback fetch
  }

  void fetch("/api/notify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => {
    // Fire-and-forget: tidak boleh mengganggu pengalaman pengunjung
  });
}

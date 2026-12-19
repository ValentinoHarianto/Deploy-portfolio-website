import type { NextRequest } from "next/server";

const ALLOWED_EVENTS = new Set([
  "visit",
  "cv_preview",
  "cv_download",
  "project_open",
  "contact_click",
] as const);

type NotifyEvent = "visit" | "cv_preview" | "cv_download" | "project_open" | "contact_click";

const EVENT_META: Record<NotifyEvent, { icon: string; label: string }> = {
  visit: { icon: "👀", label: "Kunjungan Website Baru" },
  cv_preview: { icon: "📄", label: "Pengunjung Membuka Pratinjau CV" },
  cv_download: { icon: "⬇️", label: "Pengunjung Mengunduh CV (PDF)" },
  project_open: { icon: "🖼️", label: "Pengunjung Membuka Studi Karya" },
  contact_click: { icon: "💬", label: "Pengunjung Mengklik Kontak" },
};

const BOT_UA_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|whatsapp|linkedinbot|twitterbot|slackbot|discordbot|telegrambot|headlesschrome|lighthouse|pagespeed|curl|wget|python-requests|axios|postman|insomnia|uptimerobot|pingdom|vercel-screenshot/i;

// In-memory rate limit per (IP + event + detail) dalam 5 menit.
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const MAX_RATE_LIMIT_ENTRIES = 500;
const recentEvents = new Map<string, number>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const lastSeen = recentEvents.get(key);
  if (lastSeen && now - lastSeen < RATE_LIMIT_WINDOW_MS) {
    return true;
  }

  if (recentEvents.size >= MAX_RATE_LIMIT_ENTRIES) {
    for (const [entryKey, ts] of recentEvents.entries()) {
      if (now - ts >= RATE_LIMIT_WINDOW_MS) {
        recentEvents.delete(entryKey);
      }
    }
    if (recentEvents.size >= MAX_RATE_LIMIT_ENTRIES) {
      const oldestKey = recentEvents.keys().next().value;
      if (oldestKey) recentEvents.delete(oldestKey);
    }
  }

  recentEvents.set(key, now);
  return false;
}

function sanitizeText(value: unknown, maxLength = 160): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parseDeviceSummary(userAgent: string): string {
  const isMobile = /android|iphone|ipad|ipod|mobile/i.test(userAgent);
  const device = isMobile ? "Mobile" : "Desktop";

  let browser = "Browser lain";
  if (/edg\//i.test(userAgent)) browser = "Edge";
  else if (/opr\//i.test(userAgent) || /opera/i.test(userAgent)) browser = "Opera";
  else if (/chrome\//i.test(userAgent) && !/edg\//i.test(userAgent)) browser = "Chrome";
  else if (/safari\//i.test(userAgent) && !/chrome\//i.test(userAgent)) browser = "Safari";
  else if (/firefox\//i.test(userAgent)) browser = "Firefox";

  return `${device} · ${browser}`;
}

function formatWibTime(): string {
  try {
    return (
      new Intl.DateTimeFormat("id-ID", {
        dateStyle: "medium",
        timeStyle: "medium",
        timeZone: "Asia/Jakarta",
      }).format(new Date()) + " WIB"
    );
  } catch {
    return new Date().toISOString();
  }
}

function safeDecode(value: string | null): string {
  if (!value) return "";
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export async function POST(request: NextRequest) {
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const telegramChatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!telegramToken || !telegramChatId) {
    return Response.json({ ok: true, skipped: "unconfigured" });
  }

  // Validasi origin sederhana untuk mencegah penyalahgunaan lintas domain
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return Response.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
      }
    } catch {
      return Response.json({ ok: false, error: "invalid_origin" }, { status: 400 });
    }
  }

  const userAgent = request.headers.get("user-agent") ?? "";
  if (!userAgent || BOT_UA_PATTERN.test(userAgent)) {
    return Response.json({ ok: true, skipped: "bot_filtered" });
  }

  let body: Record<string, unknown> = {};
  try {
    const parsed = await request.json();
    if (parsed && typeof parsed === "object") {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const rawEvent = sanitizeText(body.event, 32) as NotifyEvent;
  if (!ALLOWED_EVENTS.has(rawEvent)) {
    return Response.json({ ok: false, error: "invalid_event" }, { status: 400 });
  }

  const detail = sanitizeText(body.detail, 120);
  const path = sanitizeText(body.path, 120) || "/";
  const referrer = sanitizeText(body.referrer, 200) || "Langsung (Direct)";

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const rateLimitKey = `${ip}:${rawEvent}:${detail}`;
  if (isRateLimited(rateLimitKey)) {
    return Response.json({ ok: true, skipped: "rate_limited" });
  }

  const city = safeDecode(request.headers.get("x-vercel-ip-city"));
  const country = safeDecode(request.headers.get("x-vercel-ip-country"));
  const location = [city, country].filter(Boolean).join(", ") || "Tidak terdeteksi";
  const device = parseDeviceSummary(userAgent);
  const timestamp = formatWibTime();

  const { icon, label } = EVENT_META[rawEvent];
  const lines: { label: string; value: string }[] = [
    { label: "Aktivitas", value: detail ? `${label} (${detail})` : label },
    { label: "Waktu", value: timestamp },
    { label: "Perkiraan Lokasi", value: location },
    { label: "Perangkat", value: device },
    { label: "Asal Tautan", value: referrer },
    { label: "Halaman", value: path },
  ];

  const bodyLines = lines
    .map((line) => `<b>${escapeHtml(line.label)}:</b> ${escapeHtml(line.value)}`)
    .join("\n");

  const text = `${icon} <b>Portofolio — ${escapeHtml(label)}</b>\n\n${bodyLines}`;

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${telegramToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error(`Telegram notify error ${response.status}:`, errText.slice(0, 120));
      return Response.json({ ok: false, error: "telegram_delivery_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("Gagal mengirim notifikasi Telegram:", error);
    return Response.json({ ok: false, error: "telegram_network_error" }, { status: 502 });
  }

  return Response.json({ ok: true });
}

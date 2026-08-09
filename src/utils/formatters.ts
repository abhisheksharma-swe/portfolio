/**
 * Data Formatting Utilities — Professional data presentation
 */

/**
 * Format number with comma separators (1000 → "1,000")
 */
export function formatNumber(value: number, decimals = 0): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Format percentage scores (0-100 → "85%")
 */
export function formatPercentage(value: number): string {
  return `${Math.round(Math.min(Math.max(value, 0), 100))}%`;
}

/**
 * Format proficiency level as visual bar text
 * Examples: 90 → "Advanced", 70 → "Proficient", 50 → "Intermediate"
 */
export function getProficiencyLevel(
  score: number
): "Beginner" | "Intermediate" | "Proficient" | "Advanced" {
  if (score >= 80) return "Advanced";
  if (score >= 60) return "Proficient";
  if (score >= 40) return "Intermediate";
  return "Beginner";
}

/**
 * Format date with relative time (e.g., "2 months ago", "Jan 2024")
 * Extended version beyond utils/index.ts formatDate
 */
export function formatDateEnhanced(
  date: string | Date,
  format: "relative" | "short" | "long" = "short"
): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (format === "relative") {
    const now = new Date();
    const diffMs = now.getTime() - dateObj.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 30) return `${diffDays}d ago`;
    if (diffMonths < 12) return `${diffMonths}mo ago`;
    return `${diffYears}y ago`;
  }

  if (format === "short") {
    return dateObj.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  }

  return dateObj.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Format date range (e.g., "Jan 2023 - Present" or "Jan 2023 - Dec 2024")
 */
export function formatDateRange(
  startDate: string | Date,
  endDate?: string | Date | "present" | "now"
): string {
  const startStr = formatDateEnhanced(startDate, "short");

  if (!endDate || endDate === "present" || endDate === "now") {
    return `${startStr} - Present`;
  }

  const endStr = formatDateEnhanced(endDate, "short");
  return `${startStr} - ${endStr}`;
}

/**
 * Get duration text (e.g., "1 year 3 months")
 */
export function getDurationText(
  startDate: string | Date,
  endDate?: string | Date
): string {
  const start = typeof startDate === "string" ? new Date(startDate) : startDate;
  const end = endDate ? (typeof endDate === "string" ? new Date(endDate) : endDate) : new Date();

  const diffMs = end.getTime() - start.getTime();
  const diffMonths = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 30.44));
  const years = Math.floor(diffMonths / 12);
  const months = diffMonths % 12;

  if (years === 0) {
    return `${months} month${months !== 1 ? "s" : ""}`;
  }

  return `${years} year${years !== 1 ? "s" : ""}${months > 0 ? ` ${months} month${months !== 1 ? "s" : ""}` : ""}`;
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength).trimEnd()}...`;
}

/**
 * Format skill proficiency into a readable status
 */
export function formatSkillStatus(proficiency: number): {
  level: string;
  color: string;
  icon: string;
} {
  if (proficiency >= 80)
    return { level: "Expert", color: "text-emerald-400", icon: "⭐⭐⭐⭐⭐" };
  if (proficiency >= 60)
    return { level: "Advanced", color: "text-blue-400", icon: "⭐⭐⭐⭐" };
  if (proficiency >= 40)
    return { level: "Intermediate", color: "text-yellow-400", icon: "⭐⭐⭐" };
  return { level: "Learning", color: "text-slate-400", icon: "⭐⭐" };
}

/**
 * Format byte sizes (1024 → "1 KB")
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";

  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
}

/**
 * Format phone number (1234567890 → "(123) 456-7890")
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length !== 10) return phone;
  return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
}

/**
 * Format currency (1000 → "$1,000.00")
 */
export function formatCurrencyEnhanced(
  value: number,
  currency: string = "USD"
): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(value);
}

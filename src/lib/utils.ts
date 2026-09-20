import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("id-ID").format(num);
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function formatShortDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
  }).format(d);
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function generateSKU(prefix: string, counter: number): string {
  return `${prefix}-${counter.toString().padStart(4, "0")}`;
}

export function getConfidenceColor(confidence: string): string {
  switch (confidence) {
    case "High":
      return "text-green-600 bg-green-50";
    case "Medium-High":
      return "text-blue-600 bg-blue-50";
    case "Medium":
      return "text-yellow-600 bg-yellow-50";
    case "Low":
      return "text-red-600 bg-red-50";
    default:
      return "text-gray-600 bg-gray-50";
  }
}

export function getStockStatusColor(status: string): string {
  switch (status) {
    case "Healthy":
      return "text-green-600 bg-green-50 border-green-200";
    case "Low":
      return "text-yellow-600 bg-yellow-50 border-yellow-200";
    case "Critical":
      return "text-red-600 bg-red-50 border-red-200";
    case "Overstock":
      return "text-purple-600 bg-purple-50 border-purple-200";
    default:
      return "text-gray-600 bg-gray-50 border-gray-200";
  }
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case "P0":
      return "text-red-700 bg-red-100 border-red-300";
    case "P1":
      return "text-orange-700 bg-orange-100 border-orange-300";
    case "P2":
      return "text-yellow-700 bg-yellow-100 border-yellow-300";
    case "P3":
      return "text-blue-700 bg-blue-100 border-blue-300";
    default:
      return "text-gray-700 bg-gray-100 border-gray-300";
  }
}

export function daysUntilStockout(
  availableStock: number,
  dailyDemand: number
): number | null {
  if (dailyDemand <= 0) return null;
  return Math.round((availableStock / dailyDemand) * 10) / 10;
}

export function calculateROP(
  avgDailyDemand: number,
  leadTimeDays: number,
  safetyStock: number
): number {
  return Math.ceil(avgDailyDemand * leadTimeDays + safetyStock);
}

export function calculateSafetyStock(
  avgDailyDemand: number,
  demandStdDev: number,
  leadTimeDays: number,
  serviceLevelZ: number = 1.65 // 95% service level
): number {
  return Math.ceil(serviceLevelZ * demandStdDev * Math.sqrt(leadTimeDays));
}

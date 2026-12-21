import { USER_STATUS } from "@/lib/enum";
import type { UserDetails } from "@/lib/types";

export const STATUS_DOT_COLORS: Record<USER_STATUS, string> = {
  [USER_STATUS.ACTIVE]: "#10b981",
  [USER_STATUS.PENDING]: "#f59e0b",
  [USER_STATUS.INACTIVE]: "#6b7280",
  [USER_STATUS.BLOCKED]: "#ef4444",
};

export function formatEnumLabel(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getDisplayName(user: UserDetails): string {
  const fullName =
    user.name?.trim() ||
    `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
  if (fullName) return fullName;
  if (user.username) return user.username;
  if (user.email) return user.email;
  return "User Profile";
}

export function getInitials(user: UserDetails): string {
  const first = user.firstName?.trim().charAt(0) ?? "";
  const last = user.lastName?.trim().charAt(0) ?? "";
  if (first || last) return `${first}${last}`.toUpperCase();
  return getDisplayName(user).slice(0, 2).toUpperCase();
}

export function formatDateTime(value: string | null): string {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

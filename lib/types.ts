import type { USER_ROLE, USER_STATUS } from "@/lib/enum";

export interface LoginValues {
  email: string;
  password: string;
}

export interface KpiSummary {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  delta: string;
  detailLabel: string;
  detailValue: string;
  targetHref: string;
}

export interface UserAnalyticsPoint {
  label: string;
  activeUsers: number;
  newSignups: number;
}

export interface TokenUsagePoint {
  label: string;
  inputTokensK: number;
  outputTokensK: number;
}

export type UserVerificationStatus = "Verified" | "Pending";

export type UserPlan = "Pro" | "Team" | "Starter";

export interface RegisteredUser {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone?: string;
  profileImage?: string;
  avatarColor: string;
  plan: UserPlan;
  role?: USER_ROLE;
  status: UserVerificationStatus;
  tokensUsed: number;
  registeredAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthUser {
  identityId: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  role: string;
  profileImage: string | null;
}

export interface LoginResponse {
  success: boolean;
  statusCode: number;
  message: string;
  csrfToken: string;
  user: AuthUser;
}

export interface UserRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: USER_ROLE;
  phone: string;
  countryCode: string;
  userName?: string;
  profileImage?: File | string | null;
}

export interface PAGINATION_REQUEST {
  page: string | number;
  limit: string | number;
  search:string
}

export interface UserListItem {
  email: string | null;
  username: string | null;
  phone: string | null;
  countryCode: string | null;
  emergencyContact: string | null;
  firstName: string | null;
  lastName: string | null;
  profileImage: string | null;
  lastLoginAt: string | null;
  role: USER_ROLE;
  status: USER_STATUS;
  deletedAt: string | null;
  identityId?: string;
  createdAt: string;
  updatedAt: string;
  name: string | null;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface UserListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: UserListItem[];
  meta: PaginationMeta;
}

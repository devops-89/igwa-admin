import type {
  FeedbackDeveloperStatus,
  FeedbackStatus,
  USER_ROLE,
  USER_STATUS,
} from "@/lib/enum";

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
  search: string;
  role: USER_ROLE;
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

export interface UserProfile {
  badgeNumber: string | null;
  station: string | null;
  rank: string | null;
  department: string | null;
  district: string | null;
  deletedAt: string | null;
  identityId: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserDetails extends UserListItem {
  userProfile?: UserProfile | null;
}

export interface UserDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: UserDetails;
}

export interface FeedbackFile {
  url: string;
  type: string;
}

export interface FeedbackUser {
  email: string | null;
  phone: string | null;
  firstName: string | null;
  lastName: string | null;
  role: USER_ROLE;
  identityId: string;
}

export interface FeedbackItem {
  title: string;
  message: string;
  files: FeedbackFile[];
  email: string | null;
  phone: string | null;
  status: FeedbackStatus;
  developerStatus: FeedbackDeveloperStatus | null;
  deletedAt: string | null;
  identityId: string;
  createdAt: string;
  updatedAt: string;
  user: FeedbackUser | null;
}

export interface FeedbackListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: FeedbackItem[];
  meta: PaginationMeta;
}

export interface FeedbackDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: FeedbackItem;
}

export interface UpdateFeedbackStatusUser {
  _id: string;
  email: string | null;
  phone: string | null;
  firstName: string | null;
  lastName: string | null;
  role: USER_ROLE;
  id: string;
}

export interface UpdateFeedbackStatusData {
  _id: string;
  userId: string;
  user: UpdateFeedbackStatusUser | null;
  title: string;
  message: string;
  files: FeedbackFile[];
  email: string | null;
  phone: string | null;
  status: FeedbackStatus;
  developerStatus: FeedbackDeveloperStatus | null;
  developerRemarks: string | null;
  adminRemarks: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  __v: number;
  id: string;
}

export interface UpdateFeedbackStatusResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: UpdateFeedbackStatusData;
}

export interface CreateFeedbackCommentRequest {
  message: string;
  files?: File[];
  parentCommentIdentityId?: string;
}

export interface CreateFeedbackCommentResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data?: unknown;
}

export interface FeedbackCommentItem {
  messageOrder: number;
  message: string;
  files: FeedbackFile[];
  deletedAt: string | null;
  identityId: string;
  parentCommentIdentityId: string | null;
  hasReplies: boolean;
  replyCount: number;
  createdAt: string;
  updatedAt: string;
  sender: FeedbackUser | null;
}

export interface FeedbackCommentsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: FeedbackCommentItem[];
  meta: PaginationMeta;
}

export interface UserChatHistoryItem {
  case_title: string;
  complainant_name: string;
  conversation_id: string;
  chat_type: string;
  title: string;
  case_id: string;
  fir_number: string;
  latest_diary_url: string;
  message_count: number;
  created_at: string;
  updated_at: string;
}

export interface UserChatHistoryResponse {
  success: boolean;
  status_code: number;
  data: UserChatHistoryItem[];
  next_cursor: string;
  has_more: boolean;
}

export interface ChatHistoryTurn {
  id: string;
  action: string;
  request: Record<string, unknown>;
  response: Record<string, unknown>;
  created_at: string;
}

export interface ChatHistoryDetailsData {
  conversation_id: string;
  chat_type: string;
  title: string;
  case_id: string;
  fir_number: string;
  latest_diary_url: string;
  message_count: number;
  created_at: string;
  updated_at: string;
  id: string;
  diary_id: string;
  case_data: Record<string, unknown>;
  turns: ChatHistoryTurn[];
}

export interface ChatHistoryDetailsResponse {
  success: boolean;
  status_code: number;
  data: ChatHistoryDetailsData;
  next_cursor: string;
  has_more: boolean;
}

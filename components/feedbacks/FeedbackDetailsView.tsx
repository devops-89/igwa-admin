"use client";

import * as React from "react";
import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import AddCommentOutlinedIcon from "@mui/icons-material/AddCommentOutlined";
import ReplyOutlinedIcon from "@mui/icons-material/ReplyOutlined";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import { useCreateFeedbackComment } from "@/hooks/feedback/createComment";
import { useFeedbackComments } from "@/hooks/feedback/getComments";
import { useFeedbackDetails } from "@/hooks/feedback/getFeedbackDetails";
import { useUpdateFeedbackStatus } from "@/hooks/feedback/updateFeedbackStatus";
import { FeedbackDeveloperStatus } from "@/lib/enum";
import { feedbackControllers } from "@/app/api/feedbackControllers";
import type {
  CreateFeedbackCommentRequest,
  FeedbackCommentItem,
  FeedbackUser,
} from "@/lib/types";
import { useModal } from "@/store/useModal";
import AddCommentDialog from "./AddCommentDialog";
import { FeedbackAttachmentThumbnail } from "./FeedbackAttachment";
import FeedbackStatusSelect from "./FeedbackStatusSelect";

interface FeedbackDetailsViewProps {
  feedbackId: string;
}

const DEV_STATUS_COLORS: Record<
  FeedbackDeveloperStatus,
  { bg: string; color: string }
> = {
  [FeedbackDeveloperStatus.PENDING]: { bg: "#fef3c7", color: "#b45309" },
  [FeedbackDeveloperStatus.IN_PROGRESS]: { bg: "#eff6ff", color: "#1d4ed8" },
  [FeedbackDeveloperStatus.DEVELOPED]: { bg: "#ecfdf5", color: "#047857" },
  [FeedbackDeveloperStatus.REJECTED]: { bg: "#fef2f2", color: "#b91c1c" },
};

function formatEnumLabel(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getUserDisplayName(
  user: FeedbackUser | null,
  fallbackEmail?: string | null,
  fallbackPhone?: string | null,
): string {
  if (user) {
    const full = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
    if (full) return full;
    if (user.email) return user.email;
    if (user.phone) return user.phone;
  }
  return fallbackEmail || fallbackPhone || "Anonymous";
}

function getUserInitials(
  user: FeedbackUser | null,
  fallbackEmail?: string | null,
  fallbackPhone?: string | null,
): string {
  if (user) {
    const first = user.firstName?.trim().charAt(0) ?? "";
    const last = user.lastName?.trim().charAt(0) ?? "";
    if (first || last) return `${first}${last}`.toUpperCase();
  }
  return getUserDisplayName(user, fallbackEmail, fallbackPhone)
    .slice(0, 2)
    .toUpperCase();
}

function formatDateTime(value: string | null): string {
  if (!value) return "â€”";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "â€”";
  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {

  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "#f8fafc",
          color: "text.secondary",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          mt: 0.25,
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block" }}
        >
          {label}
        </Typography>
        <Typography
          variant="body2"
          sx={{ fontWeight: 600, wordBreak: "break-word" }}
        >
          {value}
        </Typography>
      </Box>
    </Stack>
  );
}

export default function FeedbackDetailsView({
  feedbackId,
}: FeedbackDetailsViewProps) {
  const showModal = useModal((state) => state.showModal);
  const { feedback, loading, error, fetchFeedbackDetails, updateLocalStatus } =
    useFeedbackDetails();
  const {
    comments,
    meta: commentsMeta,
    loading: commentsLoading,
    error: commentsError,
    fetchComments,
  } = useFeedbackComments();
  const { updatingId, updateStatus } = useUpdateFeedbackStatus();
  const { createComment } = useCreateFeedbackComment();
  const [expandedReplies, setExpandedReplies] = React.useState<
    Record<string, boolean>
  >({});
  const [repliesByComment, setRepliesByComment] = React.useState<
    Record<string, FeedbackCommentItem[]>
  >({});
  const [repliesLoading, setRepliesLoading] = React.useState<
    Record<string, boolean>
  >({});

  const fetchRepliesForComment = React.useCallback(
    async (commentIdentityId: string) => {
      setRepliesLoading((prev) => ({ ...prev, [commentIdentityId]: true }));
      try {
        const res = await feedbackControllers.getFeedbackComments(
          feedbackId,
          commentIdentityId,
        );
        setRepliesByComment((prev) => ({
          ...prev,
          [commentIdentityId]: res.data?.data ?? [],
        }));
      } catch {
        setRepliesByComment((prev) => ({
          ...prev,
          [commentIdentityId]: prev[commentIdentityId] ?? [],
        }));
      } finally {
        setRepliesLoading((prev) => ({ ...prev, [commentIdentityId]: false }));
      }
    },
    [feedbackId],
  );

  const handleToggleReplies = (commentIdentityId: string) => {
    const nextExpanded = !expandedReplies[commentIdentityId];
    setExpandedReplies((prev) => ({
      ...prev,
      [commentIdentityId]: nextExpanded,
    }));

    if (nextExpanded && !repliesByComment[commentIdentityId]) {
      void fetchRepliesForComment(commentIdentityId);
    }
  };

  const handleSubmitComment = async (
    values: CreateFeedbackCommentRequest,
  ): Promise<boolean> => {
    const response = await createComment(feedbackId, values);
    if (!response) return false;

    void fetchComments(feedbackId);
    if (
      values.parentCommentIdentityId &&
      expandedReplies[values.parentCommentIdentityId]
    ) {
      void fetchRepliesForComment(values.parentCommentIdentityId);
    }
    return true;
  };

  const loadDetails = React.useCallback(() => {
    void fetchFeedbackDetails(feedbackId);
    void fetchComments(feedbackId);
  }, [fetchFeedbackDetails, fetchComments, feedbackId]);

  React.useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  const devBadge =
    feedback?.developerStatus && DEV_STATUS_COLORS[feedback.developerStatus]
      ? DEV_STATUS_COLORS[feedback.developerStatus]
      : null;

  const renderCommentCard = (
    entry: FeedbackCommentItem,
    isReply = false,
  ): React.ReactNode => {
    const senderName = getUserDisplayName(entry.sender);
    const isAdminSender =
      entry.sender?.role === "SUPER_ADMIN" || entry.sender?.role === "ADMIN";

    return (
      <Box key={entry.identityId}>
        <Box
          sx={{
            p: isReply ? 1.5 : 2,
            borderRadius: 2.5,
            bgcolor: isReply ? "#f8fafc" : "#ffffff",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={isReply ? 1 : 1.5}
            sx={{
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              mb: isReply ? 0.75 : 1,
            }}
          >
            <Stack
              direction="row"
              spacing={isReply ? 1 : 1.25}
              sx={{ alignItems: "center", minWidth: 0 }}
            >
              <Avatar
                sx={{
                  width: isReply ? 24 : 30,
                  height: isReply ? 24 : 30,
                  bgcolor: isAdminSender ? "primary.main" : "#475569",
                  fontSize: isReply ? "0.65rem" : "0.75rem",
                  fontWeight: 700,
                }}
              >
                {getUserInitials(entry.sender)}
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Stack
                  direction="row"
                  spacing={0.75}
                  sx={{ alignItems: "center", flexWrap: "wrap" }}
                >
                  {entry.sender?.identityId ? (
                    <Typography
                      component={Link}
                      href={`/dashboard/users/${entry.sender.identityId}`}
                      variant="body2"
                      noWrap
                      sx={{
                        fontWeight: 600,
                        "&:hover": { color: "primary.main" },
                      }}
                    >
                      {senderName}
                    </Typography>
                  ) : (
                    <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                      {senderName}
                    </Typography>
                  )}
                  {entry.sender?.role && (
                    <Chip
                      label={formatEnumLabel(entry.sender.role)}
                      size="small"
                      variant="outlined"
                      sx={{
                        height: isReply ? 18 : 20,
                        fontSize: isReply ? "0.64rem" : "0.68rem",
                        fontWeight: 600,
                        borderColor: "divider",
                        bgcolor: "#ffffff",
                      }}
                    />
                  )}
                </Stack>
              </Box>
            </Stack>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontSize: "0.7rem", whiteSpace: "nowrap" }}
            >
              #{entry.messageOrder} · {formatDateTime(entry.createdAt)}
            </Typography>
          </Stack>

          <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
            {entry.message}
          </Typography>

          {entry.files && entry.files.length > 0 && (
            <Stack
              direction="row"
              spacing={1}
              sx={{ mt: isReply ? 1 : 1.25, flexWrap: "wrap", gap: 1 }}
            >
              {entry.files.map((file, fileIdx) => (
                <FeedbackAttachmentThumbnail
                  key={`${entry.identityId}-file-${fileIdx}`}
                  file={file}
                  index={fileIdx}
                />
              ))}
            </Stack>
          )}

          <Stack
            direction="row"
            spacing={1}
            sx={{ mt: 1, justifyContent: "flex-end" }}
          >
            {entry.hasReplies && (
              <Button
                size="small"
                variant="text"
                onClick={() => handleToggleReplies(entry.identityId)}
                sx={{
                  color: "primary.main",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  px: 1,
                  py: 0.25,
                  minHeight: 0,
                  "&:hover": {
                    bgcolor: "rgba(37, 99, 235, 0.08)",
                  },
                }}
              >
                {expandedReplies[entry.identityId]
                  ? "Hide replies"
                  : `View replies (${entry.replyCount})`}
              </Button>
            )}
            <Button
              size="small"
              variant="text"
              startIcon={<ReplyOutlinedIcon fontSize="small" />}
              onClick={() =>
                showModal(
                  <AddCommentDialog
                    onSubmitComment={handleSubmitComment}
                    replyTo={{
                      identityId: entry.identityId,
                      messageOrder: entry.messageOrder,
                      senderName,
                      message: entry.message,
                    }}
                  />,
                )
              }
              sx={{
                color: "text.secondary",
                fontSize: "0.75rem",
                fontWeight: 600,
                px: 1,
                py: 0.25,
                minHeight: 0,
                "&:hover": {
                  color: "primary.main",
                  bgcolor: "rgba(37, 99, 235, 0.08)",
                },
              }}
            >
              Reply
            </Button>
          </Stack>
        </Box>

        {expandedReplies[entry.identityId] && (
          <Box
            sx={{
              mt: 1.25,
              ml: 2,
              pl: 2,
              borderLeft: "2px solid",
              borderColor: "#cbd5e1",
            }}
          >
            {repliesLoading[entry.identityId] ? (
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", py: 1 }}
              >
                <CircularProgress size={16} />
                <Typography variant="caption" color="text.secondary">
                  Loading replies...
                </Typography>
              </Stack>
            ) : (repliesByComment[entry.identityId]?.length ?? 0) > 0 ? (
              <Stack spacing={1.25}>
                {repliesByComment[entry.identityId].map((reply) =>
                  renderCommentCard(reply, true),
                )}
              </Stack>
            ) : (
              <Typography variant="caption" color="text.secondary">
                No replies found.
              </Typography>
            )}
          </Box>
        )}
      </Box>
    );
  };

  return (
    <Stack spacing={2.5}>
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Button
              component={Link}
              href="/dashboard/feedbacks"
              variant="outlined"
              size="small"
              startIcon={<ArrowBackOutlinedIcon fontSize="small" />}
              sx={{
                color: "text.primary",
                borderColor: "divider",
                borderRadius: 2,
                "&:hover": { borderColor: "#d1d5db", bgcolor: "#f9fafb" },
              }}
            >
              Back to Feedbacks
            </Button>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Feedback Details
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<RefreshOutlinedIcon fontSize="small" />}
              onClick={loadDetails}
              disabled={loading}
              sx={{
                color: "text.primary",
                borderColor: "divider",
                borderRadius: 2,
                "&:hover": { borderColor: "#d1d5db", bgcolor: "#f9fafb" },
              }}
            >
              Refresh
            </Button>
            <Button
              variant="contained"
              size="small"
              startIcon={<AddCommentOutlinedIcon fontSize="small" />}
              onClick={() =>
                showModal(
                  <AddCommentDialog onSubmitComment={handleSubmitComment} />,
                )
              }
              disabled={loading || !feedback}
              sx={{ borderRadius: 2, px: 1.75, py: 0.7 }}
            >
              Add Comment
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {loading ? (
        <Paper
          elevation={0}
          sx={{
            p: 6,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <CircularProgress size={32} />
          <Typography variant="body2" color="text.secondary">
            Loading feedback details...
          </Typography>
        </Paper>
      ) : error || !feedback ? (
        <Paper
          elevation={0}
          sx={{
            p: 5,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            textAlign: "center",
          }}
        >
          <Typography variant="body1" color="error" sx={{ mb: 1.5 }}>
            {error || "Feedback details not found."}
          </Typography>
          <Button variant="outlined" size="small" onClick={loadDetails}>
            Try again
          </Button>
        </Paper>
      ) : (
        <>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                alignItems: { xs: "flex-start", sm: "flex-start" },
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {feedback.title}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", mt: 0.5 }}
                >
                  ID: {feedback.identityId}
                </Typography>
              </Box>

              <Stack
                direction="row"
                spacing={1}
                sx={{ flexWrap: "wrap", alignItems: "center" }}
              >
                <FeedbackStatusSelect
                  value={feedback.status}
                  loading={updatingId === feedback.identityId}
                  ariaLabel={`Status for ${feedback.title}`}
                  onChange={async (nextStatus) => {
                    if (nextStatus === feedback.status) return;
                    const updated = await updateStatus(
                      feedback.identityId,
                      nextStatus,
                    );
                    if (updated) {
                      updateLocalStatus(updated.status);
                    }
                  }}
                />

                {feedback.developerStatus && devBadge && (
                  <Chip
                    size="small"
                    label={`Dev: ${formatEnumLabel(feedback.developerStatus)}`}
                    sx={{
                      fontWeight: 600,
                      bgcolor: devBadge.bg,
                      color: devBadge.color,
                    }}
                  />
                )}
              </Stack>
            </Stack>

            <Box
              sx={{
                mt: 2.5,
                p: 2,
                borderRadius: 2.5,
                bgcolor: "#f8fafc",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", fontWeight: 600, mb: 0.5 }}
              >
                Description
              </Typography>
              <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
                {feedback.message}
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "repeat(4, minmax(0, 1fr))",
                },
                gap: 2.5,
              }}
            >
              <MetaItem
                icon={<CalendarTodayOutlinedIcon fontSize="small" />}
                label="Created At"
                value={formatDateTime(feedback.createdAt)}
              />
              <MetaItem
                icon={<AccessTimeOutlinedIcon fontSize="small" />}
                label="Updated At"
                value={formatDateTime(feedback.updatedAt)}
              />
              <MetaItem
                icon={<EmailOutlinedIcon fontSize="small" />}
                label="Contact Email"
                value={feedback.email || feedback.user?.email || "â€”"}
              />
              <MetaItem
                icon={<PhoneOutlinedIcon fontSize="small" />}
                label="Contact Phone"
                value={feedback.phone || feedback.user?.phone || "â€”"}
              />
            </Box>
          </Paper>

          {feedback.user && (
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                Submitted By
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                  alignItems: { xs: "flex-start", sm: "center" },
                  justifyContent: "space-between",
                }}
              >
                <Stack
                  direction="row"
                  spacing={1.75}
                  sx={{ alignItems: "center", minWidth: 0 }}
                >
                  <Avatar
                    sx={{
                      width: 44,
                      height: 44,
                      bgcolor: "primary.main",
                      fontSize: "0.9rem",
                      fontWeight: 700,
                    }}
                  >
                    {getUserInitials(
                      feedback.user,
                      feedback.email,
                      feedback.phone,
                    )}
                  </Avatar>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }} noWrap>
                      {getUserDisplayName(
                        feedback.user,
                        feedback.email,
                        feedback.phone,
                      )}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: "block" }}
                      noWrap
                    >
                      {[feedback.user.email, feedback.user.phone]
                        .filter(Boolean)
                        .join(" Â· ") || "â€”"}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <Chip
                    label={formatEnumLabel(feedback.user.role)}
                    size="small"
                    variant="outlined"
                    sx={{ borderColor: "divider", fontWeight: 600 }}
                  />
                  <Button
                    component={Link}
                    href={`/dashboard/users/${feedback.user.identityId}`}
                    variant="outlined"
                    size="small"
                    sx={{
                      color: "text.primary",
                      borderColor: "divider",
                      borderRadius: 2,
                      "&:hover": { borderColor: "#d1d5db", bgcolor: "#f9fafb" },
                    }}
                  >
                    View User
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          )}

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Stack
              direction="row"
              spacing={1}
              sx={{ alignItems: "center", mb: 2 }}
            >
              <AttachFileOutlinedIcon fontSize="small" color="action" />
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Attachments ({feedback.files?.length ?? 0})
              </Typography>
            </Stack>

            {feedback.files && feedback.files.length > 0 ? (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, minmax(0, 1fr))",
                    sm: "repeat(3, minmax(0, 1fr))",
                    md: "repeat(4, minmax(0, 1fr))",
                  },
                  gap: 2,
                }}
              >
                {feedback.files.map((file, idx) => (
                  <FeedbackAttachmentThumbnail
                    key={`${feedback.identityId}-attachment-${idx}`}
                    file={file}
                    index={idx}
                    variant="card"
                  />
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No attachments uploaded for this feedback.
              </Typography>
            )}
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <ChatBubbleOutlineOutlinedIcon fontSize="small" color="action" />
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  Comments ({commentsMeta?.total ?? comments.length})
                </Typography>
              </Stack>
              <Button
                variant="outlined"
                size="small"
                startIcon={<AddCommentOutlinedIcon fontSize="small" />}
                onClick={() =>
                  showModal(
                    <AddCommentDialog onSubmitComment={handleSubmitComment} />,
                  )
                }
                sx={{
                  color: "text.primary",
                  borderColor: "divider",
                  borderRadius: 2,
                  "&:hover": { borderColor: "#d1d5db", bgcolor: "#f9fafb" },
                }}
              >
                Add Comment
              </Button>
            </Stack>

            {commentsLoading ? (
              <Stack
                spacing={1.25}
                sx={{ py: 4, alignItems: "center", justifyContent: "center" }}
              >
                <CircularProgress size={24} />
                <Typography variant="body2" color="text.secondary">
                  Loading comments...
                </Typography>
              </Stack>
            ) : commentsError && comments.length === 0 ? (
              <Stack
                spacing={1.25}
                sx={{ py: 3, alignItems: "center", justifyContent: "center" }}
              >
                <Typography variant="body2" color="error">
                  {commentsError}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => void fetchComments(feedbackId)}
                >
                  Try again
                </Button>
              </Stack>
            ) : comments.length > 0 ? (
              <Stack spacing={1.5}>
                {comments.map((entry) => renderCommentCard(entry))}
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No comments added yet.
              </Typography>
            )}
          </Paper>
        </>
      )}
    </Stack>
  );
}

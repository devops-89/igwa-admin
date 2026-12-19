"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import { useDashboardSearch } from "@/components/dashboard/DashboardShell";
import { useFeedbacks } from "@/hooks/feedback/getFeedbacks";
import { useUpdateFeedbackStatus } from "@/hooks/feedback/updateFeedbackStatus";
import { FeedbackDeveloperStatus, FeedbackStatus } from "@/lib/enum";
import type { FeedbackItem } from "@/lib/types";
import { FeedbackAttachmentThumbnail } from "./FeedbackAttachment";
import FeedbackStatusSelect, {
  formatFeedbackEnumLabel,
  renderFeedbackStatusOption,
} from "./FeedbackStatusSelect";

type StatusFilter = "All" | FeedbackStatus;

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

function getSubmitterName(item: FeedbackItem): string {
  if (item.user) {
    const full =
      `${item.user.firstName ?? ""} ${item.user.lastName ?? ""}`.trim();
    if (full) return full;
    if (item.user.email) return item.user.email;
    if (item.user.phone) return item.user.phone;
  }
  return item.email || item.phone || "Anonymous";
}

function getSubmitterInitials(item: FeedbackItem): string {
  if (item.user) {
    const first = item.user.firstName?.trim().charAt(0) ?? "";
    const last = item.user.lastName?.trim().charAt(0) ?? "";
    if (first || last) return `${first}${last}`.toUpperCase();
  }
  return getSubmitterName(item).slice(0, 2).toUpperCase();
}

function formatDate(dateString: string | null): string {
  if (!dateString) return "—";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function FeedbacksView() {
  const router = useRouter();
  const { searchQuery } = useDashboardSearch();
  const { updatingId, updateStatus } = useUpdateFeedbackStatus();
  const {
    feedbacks,
    meta,
    loading,
    error,
    fetchFeedbacks,
    updateFeedbackStatusLocal,
  } = useFeedbacks();

  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("All");

  React.useEffect(() => {
    void fetchFeedbacks();
  }, [fetchFeedbacks]);

  const query = searchQuery.trim().toLowerCase();

  const visibleFeedbacks = React.useMemo(() => {
    return feedbacks.filter((item) => {
      if (statusFilter !== "All" && item.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      const submitter = getSubmitterName(item).toLowerCase();
      const email = (item.user?.email ?? item.email ?? "").toLowerCase();
      return (
        item.title.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query) ||
        submitter.includes(query) ||
        email.includes(query)
      );
    });
  }, [feedbacks, statusFilter, query]);

  const totalFeedbacks = meta?.total ?? feedbacks.length;
  const pendingCount = feedbacks.filter(
    (item) => item.status === FeedbackStatus.PENDING,
  ).length;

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
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Feedbacks
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Review user feedback submissions, screenshots, and resolution
              statuses.
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <Chip
              label={`Total: ${totalFeedbacks.toLocaleString()}`}
              size="small"
              sx={{ bgcolor: "#eff6ff", color: "primary.main", fontWeight: 600 }}
            />
            <Chip
              label={`Pending: ${pendingCount}`}
              size="small"
              sx={{ bgcolor: "#fef3c7", color: "#b45309", fontWeight: 600 }}
            />
          </Stack>
        </Stack>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          overflow: "hidden",
          bgcolor: "background.paper",
        }}
      >
        <Stack
          direction="row"
          sx={{
            px: 2.5,
            py: 2,
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid",
            borderColor: "divider",
            flexWrap: "wrap",
            gap: 1.5,
          }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 30,
                height: 30,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "text.secondary",
                bgcolor: "#fafafa",
              }}
            >
              <ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 17 }} />
            </Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              All Feedbacks
            </Typography>
            <Chip
              label={`Showing ${visibleFeedbacks.length} of ${totalFeedbacks}`}
              size="small"
              sx={{
                bgcolor: "#f1f5f9",
                color: "text.secondary",
                fontWeight: 500,
                fontSize: "0.72rem",
                height: 22,
              }}
            />
          </Stack>

          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <TextField
              select
              size="small"
              label="Status"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as StatusFilter)
              }
              sx={{
                minWidth: 210,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  fontSize: "0.82rem",
                },
              }}
            >
              <MenuItem value="All">All</MenuItem>
              {Object.values(FeedbackStatus).map((status) => (
                <MenuItem key={status} value={status}>
                  {renderFeedbackStatusOption(status)}
                </MenuItem>
              ))}
            </TextField>

            <Button
              variant="outlined"
              size="small"
              startIcon={<RefreshOutlinedIcon sx={{ fontSize: 16 }} />}
              onClick={() => void fetchFeedbacks()}
              disabled={loading}
              sx={{
                color: "text.primary",
                borderColor: "divider",
                borderRadius: 2,
                px: 1.5,
                py: 0.45,
                fontSize: "0.78rem",
                fontWeight: 500,
                "&:hover": { borderColor: "#d1d5db", bgcolor: "#f9fafb" },
              }}
            >
              Refresh
            </Button>
          </Stack>
        </Stack>

        <Box sx={{ overflowX: "auto" }}>
          <Box sx={{ minWidth: 880 }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "2fr 1.5fr 0.9fr 1.5fr 0.85fr",
                px: 2.5,
                py: 1.25,
                bgcolor: "#fcfcfd",
                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 600 }}
              >
                Feedback
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 600 }}
              >
                Submitted By
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 600 }}
              >
                Attachments
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 600 }}
              >
                Status
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 600, textAlign: "right" }}
              >
                Created
              </Typography>
            </Box>

            {loading ? (
              <Stack
                spacing={1.5}
                sx={{ py: 6, alignItems: "center", justifyContent: "center" }}
              >
                <CircularProgress size={28} />
                <Typography variant="body2" color="text.secondary">
                  Loading feedbacks...
                </Typography>
              </Stack>
            ) : error && visibleFeedbacks.length === 0 ? (
              <Stack
                spacing={1.5}
                sx={{ py: 5, alignItems: "center", justifyContent: "center" }}
              >
                <Typography variant="body2" color="error">
                  {error}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => void fetchFeedbacks()}
                >
                  Try again
                </Button>
              </Stack>
            ) : visibleFeedbacks.length === 0 ? (
              <Box sx={{ py: 5, textAlign: "center" }}>
                <Typography variant="body2" color="text.secondary">
                  No feedbacks found.
                </Typography>
              </Box>
            ) : (
              visibleFeedbacks.map((item, index) => {
                const submitterName = getSubmitterName(item);
                const submitterEmail = item.user?.email || item.email;
                const submitterPhone = item.user?.phone || item.phone;
                const devBadge = item.developerStatus
                  ? DEV_STATUS_COLORS[item.developerStatus]
                  : null;

                const handleNavigate = () => {
                  if (item.identityId) {
                    router.push(`/dashboard/feedbacks/${item.identityId}`);
                  }
                };

                return (
                  <Box
                    key={item.identityId}
                    role={item.identityId ? "button" : undefined}
                    tabIndex={item.identityId ? 0 : undefined}
                    onClick={item.identityId ? handleNavigate : undefined}
                    onKeyDown={
                      item.identityId
                        ? (event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              handleNavigate();
                            }
                          }
                        : undefined
                    }
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "2fr 1.5fr 0.9fr 1.5fr 0.85fr",
                      alignItems: "center",
                      gap: 1.5,
                      px: 2.5,
                      py: 1.75,
                      borderBottom:
                        index < visibleFeedbacks.length - 1
                          ? "1px solid"
                          : "none",
                      borderColor: "#f1f5f9",
                      cursor: item.identityId ? "pointer" : "default",
                      "&:hover": {
                        bgcolor: item.identityId ? "#f8fafc" : "#fcfcfd",
                      },
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                        {item.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {item.message}
                      </Typography>
                    </Box>

                    <Stack
                      direction="row"
                      spacing={1.25}
                      sx={{ alignItems: "center", minWidth: 0 }}
                    >
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: "#2563eb",
                          fontSize: "0.75rem",
                          fontWeight: 600,
                        }}
                      >
                        {getSubmitterInitials(item)}
                      </Avatar>
                      <Box sx={{ minWidth: 0 }}>
                        {item.user?.identityId ? (
                          <Typography
                            component={Link}
                            href={`/dashboard/users/${item.user.identityId}`}
                            onClick={(event) => event.stopPropagation()}
                            variant="body2"
                            noWrap
                            sx={{
                              fontWeight: 600,
                              display: "block",
                              "&:hover": { color: "primary.main" },
                            }}
                          >
                            {submitterName}
                          </Typography>
                        ) : (
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600 }}
                            noWrap
                          >
                            {submitterName}
                          </Typography>
                        )}
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          noWrap
                          sx={{ display: "block" }}
                        >
                          {[submitterEmail, submitterPhone]
                            .filter(Boolean)
                            .join(" · ") || "—"}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack
                      direction="row"
                      spacing={0.75}
                      sx={{ alignItems: "center", flexWrap: "wrap" }}
                    >
                      {item.files && item.files.length > 0 ? (
                        item.files.map((file, fileIdx) => (
                          <FeedbackAttachmentThumbnail
                            key={`${item.identityId}-file-${fileIdx}`}
                            file={file}
                            index={fileIdx}
                          />
                        ))
                      ) : (
                        <Stack
                          direction="row"
                          spacing={0.5}
                          sx={{ alignItems: "center", color: "text.secondary" }}
                        >
                          <AttachFileOutlinedIcon sx={{ fontSize: 15 }} />
                          <Typography variant="caption">None</Typography>
                        </Stack>
                      )}
                    </Stack>

                    <Stack
                      spacing={0.75}
                      onClick={(event) => event.stopPropagation()}
                      onKeyDown={(event) => event.stopPropagation()}
                      sx={{ alignItems: "flex-start" }}
                    >
                      <FeedbackStatusSelect
                        value={item.status}
                        loading={updatingId === item.identityId}
                        ariaLabel={`Status for ${item.title}`}
                        onChange={async (nextStatus) => {
                          if (nextStatus === item.status) return;
                          const updated = await updateStatus(
                            item.identityId,
                            nextStatus,
                          );
                          if (updated) {
                            updateFeedbackStatusLocal(
                              item.identityId,
                              updated.status,
                            );
                          }
                        }}
                      />
                      {item.developerStatus && devBadge && (
                        <Chip
                          label={`Dev: ${formatFeedbackEnumLabel(item.developerStatus)}`}
                          size="small"
                          sx={{
                            height: 20,
                            fontSize: "0.68rem",
                            fontWeight: 600,
                            bgcolor: devBadge.bg,
                            color: devBadge.color,
                          }}
                        />
                      )}
                    </Stack>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ textAlign: "right" }}
                    >
                      {formatDate(item.createdAt)}
                    </Typography>
                  </Box>
                );
              })
            )}
          </Box>
        </Box>
      </Paper>
    </Stack>
  );
}

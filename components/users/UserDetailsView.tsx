"use client";

import * as React from "react";
import Link from "next/link";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import { useUserChatHistory } from "@/hooks/users/getUserChatHistory";
import { useUserDetails } from "@/hooks/users/getUserDetails";
import UserAccountDetailsCard from "./UserAccountDetailsCard";
import UserChatHistoryCard from "./UserChatHistoryCard";
import UserProfileHeader from "./UserProfileHeader";

interface UserDetailsViewProps {
  userId: string;
}

export default function UserDetailsView({ userId }: UserDetailsViewProps) {
  const { user, loading, error, fetchUserDetails } = useUserDetails();
  const {
    chats,
    nextCursor,
    hasMore,
    loading: chatsLoading,
    loadingMore: chatsLoadingMore,
    error: chatsError,
    fetchChatHistory,
  } = useUserChatHistory();

  const lastFetchedUserIdRef = React.useRef<string | null>(null);

  const loadDetails = React.useCallback(() => {
    void fetchUserDetails(userId);
    void fetchChatHistory(userId, 1, 10, false);
  }, [fetchUserDetails, fetchChatHistory, userId]);

  React.useEffect(() => {
    if (lastFetchedUserIdRef.current === userId) return;
    lastFetchedUserIdRef.current = userId;
    void fetchUserDetails(userId);
    void fetchChatHistory(userId, 1, 10, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  return (
    <Stack spacing={2.5}>
      <Paper
        elevation={0}
        sx={{
          p: 2,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Button
            component={Link}
            href="/dashboard/users"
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
            Back to Users
          </Button>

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
            bgcolor: "background.paper",
          }}
        >
          <Stack spacing={1.5} sx={{ alignItems: "center" }}>
            <CircularProgress size={26} />
            <Typography variant="body2" color="text.secondary">
              Loading user details...
            </Typography>
          </Stack>
        </Paper>
      ) : error && !user ? (
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Stack spacing={1.5} sx={{ alignItems: "center" }}>
            <Typography variant="body2" color="error">
              {error}
            </Typography>
            <Button variant="outlined" size="small" onClick={loadDetails}>
              Try again
            </Button>
          </Stack>
        </Paper>
      ) : !user ? (
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center" }}
          >
            User details not found.
          </Typography>
        </Paper>
      ) : (
        <>
          <UserProfileHeader user={user} userId={userId} />
          <UserAccountDetailsCard user={user} />
          <UserChatHistoryCard
            userId={userId}
            chats={chats}
            loading={chatsLoading}
            loadingMore={chatsLoadingMore}
            error={chatsError}
            hasMore={hasMore}
            nextCursor={nextCursor}
            onRetry={() => void fetchChatHistory(userId, 1, 10, false)}
            onLoadMore={(cursor) => void fetchChatHistory(userId, cursor, 10, true)}
          />
        </>
      )}
    </Stack>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import type { UserChatHistoryItem } from "@/lib/types";
import { formatDateTime, formatEnumLabel } from "./userDetailsUtils";

interface UserChatHistoryCardProps {
  userId: string;
  chats: UserChatHistoryItem[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  nextCursor: string;
  onRetry: () => void;
  onLoadMore: (cursor: string) => void;
}

export default function UserChatHistoryCard({
  userId,
  chats,
  loading,
  loadingMore,
  error,
  hasMore,
  nextCursor,
  onRetry,
  onLoadMore,
}: UserChatHistoryCardProps) {
  const loadMoreRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasMore || loading || loadingMore || !nextCursor) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore(nextCursor);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, nextCursor, loading, loadingMore, onLoadMore]);

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2 }}>
        <ChatBubbleOutlineOutlinedIcon fontSize="small" color="action" />
        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
          Chat History ({chats.length})
        </Typography>
      </Stack>

      {loading ? (
        <Stack
          direction="row"
          spacing={1.25}
          sx={{ alignItems: "center", py: 2 }}
        >
          <CircularProgress size={18} />
          <Typography variant="body2" color="text.secondary">
            Loading chat history...
          </Typography>
        </Stack>
      ) : error && chats.length === 0 ? (
        <Stack spacing={1.25} sx={{ alignItems: "flex-start" }}>
          <Typography variant="body2" color="error">
            {error}
          </Typography>
          <Button size="small" variant="outlined" onClick={onRetry}>
            Try again
          </Button>
        </Stack>
      ) : chats.length > 0 ? (
        <Stack spacing={1.5}>
          {chats.map((chat) => (
            <Box
              key={chat.conversation_id}
              component={Link}
              href={`/dashboard/users/${userId}/chats/${chat.conversation_id}`}
              sx={{
                display: "block",
                textDecoration: "none",
                color: "inherit",
                p: 2,
                borderRadius: 2.5,
                bgcolor: "#f8fafc",
                border: "1px solid",
                borderColor: "divider",
                transition: "border-color 0.15s ease, background-color 0.15s ease",
                "&:hover": {
                  borderColor: "primary.main",
                  bgcolor: "#f1f5f9",
                },
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{
                  alignItems: { xs: "flex-start", sm: "center" },
                  justifyContent: "space-between",
                  mb: 0.75,
                }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ alignItems: "center", flexWrap: "wrap" }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {chat.title || chat.case_title || "Untitled Chat"}
                  </Typography>
                  {chat.chat_type && (
                    <Chip
                      label={formatEnumLabel(chat.chat_type)}
                      size="small"
                      variant="outlined"
                      sx={{
                        height: 20,
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        borderColor: "divider",
                        bgcolor: "#ffffff",
                      }}
                    />
                  )}
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  {formatDateTime(chat.updated_at)}
                </Typography>
              </Stack>

              <Stack
                direction="row"
                spacing={2}
                sx={{ flexWrap: "wrap", rowGap: 0.5 }}
              >
                {chat.fir_number && (
                  <Typography variant="caption" color="text.secondary">
                    FIR: {chat.fir_number}
                  </Typography>
                )}
                {chat.complainant_name && (
                  <Typography variant="caption" color="text.secondary">
                    Complainant: {chat.complainant_name}
                  </Typography>
                )}
                <Typography variant="caption" color="text.secondary">
                  Messages: {chat.message_count}
                </Typography>
              </Stack>
            </Box>
          ))}

          {hasMore && (
            <Box
              ref={loadMoreRef}
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                py: 1.5,
              }}
            >
              {loadingMore && (
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <CircularProgress size={16} />
                  <Typography variant="caption" color="text.secondary">
                    Loading more conversations...
                  </Typography>
                </Stack>
              )}
            </Box>
          )}
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary">
          No chat history found.
        </Typography>
      )}
    </Paper>
  );
}

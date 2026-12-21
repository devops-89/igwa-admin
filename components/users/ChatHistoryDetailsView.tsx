"use client";

import * as React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import { useChatDetails } from "@/hooks/users/getChatDetails";
import { formatDateTime, formatEnumLabel } from "./userDetailsUtils";

interface ChatHistoryDetailsViewProps {
  userId: string;
  conversationId: string;
}

export default function ChatHistoryDetailsView({
  userId,
  conversationId,
}: ChatHistoryDetailsViewProps) {
  const { chatDetails, loading, error, fetchChatDetails } = useChatDetails();

  const loadChatDetails = React.useCallback(() => {
    void fetchChatDetails(userId, conversationId);
  }, [fetchChatDetails, userId, conversationId]);

  React.useEffect(() => {
    loadChatDetails();
  }, [loadChatDetails]);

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
            href={`/dashboard/users/${userId}`}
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
            Back to User
          </Button>

          <Button
            variant="outlined"
            size="small"
            startIcon={<RefreshOutlinedIcon fontSize="small" />}
            onClick={loadChatDetails}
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
              Loading chat details...
            </Typography>
          </Stack>
        </Paper>
      ) : error && !chatDetails ? (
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
            <Button variant="outlined" size="small" onClick={loadChatDetails}>
              Try again
            </Button>
          </Stack>
        </Paper>
      ) : !chatDetails ? (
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
            Chat details not found.
          </Typography>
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
              bgcolor: "background.paper",
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {chatDetails.title || "Untitled Chat"}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Conversation ID: {chatDetails.conversation_id}
                </Typography>
              </Box>
              {chatDetails.chat_type && (
                <Chip
                  label={formatEnumLabel(chatDetails.chat_type)}
                  size="small"
                  variant="outlined"
                  sx={{ fontWeight: 600, borderColor: "divider" }}
                />
              )}
            </Stack>

            <Divider sx={{ mb: 2 }} />

            <Stack
              direction="row"
              spacing={3}
              sx={{ flexWrap: "wrap", rowGap: 1 }}
            >
              <Typography variant="body2" color="text.secondary">
                <strong>FIR Number:</strong> {chatDetails.fir_number || "—"}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Case ID:</strong> {chatDetails.case_id || "—"}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Messages:</strong> {chatDetails.message_count}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Created:</strong> {formatDateTime(chatDetails.created_at)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Updated:</strong> {formatDateTime(chatDetails.updated_at)}
              </Typography>
            </Stack>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "#f8fafc",
            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              Chat ({chatDetails.turns?.length ?? 0})
            </Typography>

            {chatDetails.turns && chatDetails.turns.length > 0 ? (
              <Stack spacing={2}>
                {chatDetails.turns.map((turn, index) => {
                  const query =
                    typeof turn.request?.query === "string"
                      ? turn.request.query.trim()
                      : "";
                  const answer =
                    typeof turn.response?.answer === "string"
                      ? turn.response.answer.trim()
                      : typeof turn.response?.message === "string"
                        ? turn.response.message.trim()
                        : "";
                  const pdfUrl =
                    typeof turn.response?.pdf_download_url === "string"
                      ? turn.response.pdf_download_url.trim()
                      : "";

                  if (!query && !answer && !pdfUrl) return null;

                  return (
                    <Stack key={turn.id || index} spacing={1.25}>
                      {query && (
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Box
                            sx={{
                              maxWidth: { xs: "88%", sm: "72%" },
                              px: 2,
                              py: 1.25,
                              borderRadius: "16px 16px 4px 16px",
                              bgcolor: "#dcf8c6",
                              border: "1px solid",
                              borderColor: "#bbf7d0",
                              boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                            }}
                          >
                            <Typography
                              variant="body2"
                              sx={{ whiteSpace: "pre-line", color: "#0f172a" }}
                            >
                              {query}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{
                                display: "block",
                                textAlign: "right",
                                mt: 0.5,
                                fontSize: "0.68rem",
                              }}
                            >
                              {formatDateTime(turn.created_at)}
                            </Typography>
                          </Box>
                        </Box>
                      )}

                      {(answer || pdfUrl) && (
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "flex-start",
                          }}
                        >
                          <Box
                            sx={{
                              maxWidth: { xs: "88%", sm: "72%" },
                              px: 2,
                              py: 1.25,
                              borderRadius: "16px 16px 16px 4px",
                              bgcolor: "#ffffff",
                              border: "1px solid",
                              borderColor: "divider",
                              boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                            }}
                          >
                            {answer && (
                              <Typography
                                variant="body2"
                                sx={{ whiteSpace: "pre-line", color: "#0f172a" }}
                              >
                                {answer}
                              </Typography>
                            )}

                            {pdfUrl && (
                              <Button
                                component="a"
                                href={pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="outlined"
                                size="small"
                                startIcon={
                                  <PictureAsPdfOutlinedIcon
                                    sx={{ color: "#dc2626" }}
                                  />
                                }
                                endIcon={
                                  <OpenInNewOutlinedIcon fontSize="small" />
                                }
                                sx={{
                                  mt: answer ? 1.25 : 0,
                                  borderRadius: 2,
                                  textTransform: "none",
                                  borderColor: "divider",
                                  bgcolor: "#fef2f2",
                                  color: "#991b1b",
                                  fontWeight: 600,
                                  "&:hover": {
                                    bgcolor: "#fee2e2",
                                    borderColor: "#fca5a5",
                                  },
                                }}
                              >
                                Preview Case Diary PDF
                              </Button>
                            )}

                            <Stack
                              direction="row"
                              spacing={1}
                              sx={{
                                alignItems: "center",
                                justifyContent: "space-between",
                                mt: 0.75,
                              }}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontSize: "0.68rem" }}
                              >
                                {formatEnumLabel(turn.action)}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontSize: "0.68rem" }}
                              >
                                {formatDateTime(turn.created_at)}
                              </Typography>
                            </Stack>
                          </Box>
                        </Box>
                      )}
                    </Stack>
                  );
                })}
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No messages found.
              </Typography>
            )}
          </Paper>
        </>
      )}
    </Stack>
  );
}

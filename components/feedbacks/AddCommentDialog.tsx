"use client";

import * as React from "react";
import { useFormik } from "formik";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import FormHelperText from "@mui/material/FormHelperText";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AddCommentOutlinedIcon from "@mui/icons-material/AddCommentOutlined";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import type { CreateFeedbackCommentRequest } from "@/lib/types";
import { feedbackCommentValidationSchema } from "@/lib/validation";
import { useModal } from "@/store/useModal";

const MAX_FILES = 5;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

interface AddCommentDialogProps {
  onSubmitComment: (values: CreateFeedbackCommentRequest) => Promise<boolean>;
  replyTo?: {
    identityId: string;
    messageOrder: number;
    senderName: string;
    message?: string;
  };
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AddCommentDialog({
  onSubmitComment,
  replyTo,
}: AddCommentDialogProps) {
  const hideModal = useModal((state) => state.hideModal);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [fileError, setFileError] = React.useState<string | null>(null);

  const resetLocalState = () => {
    setIsDragging(false);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formik = useFormik<CreateFeedbackCommentRequest>({
    initialValues: {
      message: "",
      files: [],
    },
    validationSchema: feedbackCommentValidationSchema,
    onSubmit: async (values, helpers) => {
      const ok = await onSubmitComment({
        message: values.message.trim(),
        files: values.files ?? [],
        ...(replyTo?.identityId
          ? { parentCommentIdentityId: replyTo.identityId }
          : {}),
      });
      if (ok) {
        helpers.resetForm();
        resetLocalState();
        hideModal();
      }
    },
  });

  const handleFilesAdded = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const existing = formik.values.files ?? [];
    const incoming = Array.from(fileList);
    const nextFiles = [...existing];

    for (const file of incoming) {
      if (nextFiles.length >= MAX_FILES) {
        setFileError(`You can upload up to ${MAX_FILES} files.`);
        break;
      }

      const isAllowedType =
        file.type.startsWith("image/") || file.type === "application/pdf";
      if (!isAllowedType) {
        setFileError("Only image files and PDFs are supported.");
        continue;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        setFileError(`"${file.name}" exceeds the 5 MB file size limit.`);
        continue;
      }

      setFileError(null);
      nextFiles.push(file);
    }

    formik.setFieldValue("files", nextFiles);
    formik.setFieldTouched("files", true, false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRemoveFile = (indexToRemove: number) => {
    const nextFiles = (formik.values.files ?? []).filter(
      (_file, index) => index !== indexToRemove,
    );
    formik.setFieldValue("files", nextFiles);
    setFileError(null);
  };

  const handleClose = () => {
    if (formik.isSubmitting) return;
    formik.resetForm();
    resetLocalState();
    hideModal();
  };

  const filesErrorMessage =
    fileError ||
    (formik.touched.files && typeof formik.errors.files === "string"
      ? formik.errors.files
      : undefined);

  const selectedFiles = formik.values.files ?? [];

  return (
    <Box>
      <Stack
        direction="row"
        spacing={1.25}
        sx={{ alignItems: "center", pb: 2, pr: 4 }}
      >
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: 1.5,
            bgcolor: "#eff6ff",
            color: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AddCommentOutlinedIcon fontSize="small" />
        </Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {replyTo ? `Reply to #${replyTo.messageOrder}` : "Add Comment"}
        </Typography>
      </Stack>

      <Divider sx={{ mb: 2.5 }} />

      {replyTo && (
        <Box
          sx={{
            mb: 2,
            p: 1.5,
            borderRadius: 2,
            bgcolor: "#f8fafc",
            borderLeft: "3px solid",
            borderColor: "primary.main",
          }}
        >
          <Typography
            variant="caption"
            sx={{ fontWeight: 600, color: "text.primary", display: "block" }}
          >
            Replying to {replyTo.senderName} (#{replyTo.messageOrder})
          </Typography>
          {replyTo.message && (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                mt: 0.25,
              }}
            >
              {replyTo.message}
            </Typography>
          )}
        </Box>
      )}

      <Box component="form" noValidate onSubmit={formik.handleSubmit}>
        <Stack spacing={2.25}>
          <TextField
            id="feedback-comment-message"
            name="message"
            label="Message"
            placeholder="Write your comment message for this feedback..."
            multiline
            minRows={4}
            fullWidth
            required
            autoFocus
            value={formik.values.message}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={Boolean(formik.touched.message && formik.errors.message)}
            helperText={formik.touched.message && formik.errors.message}
          />

          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block", mb: 0.75, fontWeight: 500 }}
            >
              Files (Optional, up to {MAX_FILES})
            </Typography>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,application/pdf"
              multiple
              hidden
              onChange={(event) => handleFilesAdded(event.target.files)}
            />

            <Box
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(event) => {
                event.preventDefault();
                setIsDragging(false);
              }}
              onDrop={(event) => {
                event.preventDefault();
                setIsDragging(false);
                handleFilesAdded(event.dataTransfer.files);
              }}
              sx={{
                p: 2.25,
                borderRadius: 2.5,
                border: "1.5px dashed",
                borderColor: filesErrorMessage
                  ? "error.main"
                  : isDragging
                    ? "primary.main"
                    : "divider",
                bgcolor: isDragging ? "#eff6ff" : "#fafafa",
                textAlign: "center",
                cursor: "pointer",
                transition:
                  "border-color 0.15s ease, background-color 0.15s ease",
                "&:hover": {
                  borderColor: filesErrorMessage
                    ? "error.main"
                    : "primary.main",
                  bgcolor: "#f8fafc",
                },
              }}
            >
              <CloudUploadOutlinedIcon
                sx={{
                  fontSize: 26,
                  color: isDragging ? "primary.main" : "text.secondary",
                  mb: 0.5,
                }}
              />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Drag &amp; drop files here, or{" "}
                <Box
                  component="span"
                  sx={{ color: "primary.main", fontWeight: 600 }}
                >
                  browse
                </Box>
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Images or PDFs up to 5 MB each
              </Typography>
            </Box>

            {selectedFiles.length > 0 && (
              <Stack
                direction="row"
                spacing={1}
                sx={{ mt: 1.5, flexWrap: "wrap", gap: 1 }}
              >
                {selectedFiles.map((file, idx) => (
                  <Chip
                    key={`${file.name}-${idx}`}
                    icon={<AttachFileOutlinedIcon fontSize="small" />}
                    label={`${file.name} (${formatFileSize(file.size)})`}
                    onDelete={() => handleRemoveFile(idx)}
                    size="small"
                    variant="outlined"
                    sx={{
                      borderColor: "divider",
                      bgcolor: "#ffffff",
                      maxWidth: "100%",
                    }}
                  />
                ))}
              </Stack>
            )}

            {filesErrorMessage && (
              <FormHelperText error sx={{ mx: 0.5 }}>
                {filesErrorMessage}
              </FormHelperText>
            )}
          </Box>
        </Stack>

        <Divider sx={{ mt: 3, mb: 2 }} />

        <Stack direction="row" spacing={1.25} sx={{ justifyContent: "flex-end" }}>
          <Button
            onClick={handleClose}
            disabled={formik.isSubmitting}
            color="inherit"
            sx={{ color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={formik.isSubmitting}
            startIcon={
              formik.isSubmitting ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <SendOutlinedIcon fontSize="small" />
              )
            }
          >
            {formik.isSubmitting ? "Posting..." : "Post Comment"}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}

"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import type { FeedbackFile } from "@/lib/types";
import { useModal } from "@/store/useModal";

function formatFileType(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function isPdfFile(file: FeedbackFile): boolean {
  return (
    file.type?.toUpperCase().includes("PDF") ||
    /\.pdf($|\?)/i.test(file.url)
  );
}

function isImageUrl(url: string): boolean {
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:image/") ||
    url.startsWith("blob:")
  );
}

export function FeedbackAttachmentThumbnail({
  file,
  index,
  variant = "compact",
}: {
  file: FeedbackFile;
  index: number;
  variant?: "compact" | "card";
}) {
  const showModal = useModal((state) => state.showModal);
  const isPdf = isPdfFile(file);
  const [hasError, setHasError] = React.useState(
    isPdf || !isImageUrl(file.url),
  );

  React.useEffect(() => {
    setHasError(isPdf || !isImageUrl(file.url));
  }, [file.url, isPdf]);

  const typeLabel = isPdf
    ? "PDF"
    : formatFileType(file.type || "Attachment");
  const FallbackIcon = isPdf
    ? PictureAsPdfOutlinedIcon
    : file.type?.toUpperCase() === "PHOTOGRAPH" ||
        file.type?.toUpperCase() === "IMAGE"
      ? ImageOutlinedIcon
      : InsertDriveFileOutlinedIcon;

  if (variant === "card") {
    const cardBody = (
      <>
        {hasError ? (
          <Stack
            spacing={0.75}
            sx={{
              height: 140,
              alignItems: "center",
              justifyContent: "center",
              color: isPdf ? "#dc2626" : "text.secondary",
              bgcolor: isPdf ? "#fef2f2" : "#f1f5f9",
              px: 1,
            }}
          >
            <FallbackIcon sx={{ fontSize: isPdf ? 38 : 32 }} />
            {!isPdf && (
              <Typography variant="caption" color="text.secondary">
                Preview unavailable
              </Typography>
            )}
          </Stack>
        ) : (
          <Box
            component="img"
            src={file.url}
            alt=""
            onError={() => setHasError(true)}
            sx={{
              width: "100%",
              height: 140,
              objectFit: "cover",
              display: "block",
            }}
          />
        )}
        <Stack
          direction="row"
          sx={{
            px: 1.5,
            py: 1,
            bgcolor: "#ffffff",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            {typeLabel} #{index + 1}
          </Typography>
          {isPdf && (
            <OpenInNewOutlinedIcon
              sx={{ fontSize: 14, color: "text.secondary" }}
            />
          )}
        </Stack>
      </>
    );

    if (isPdf) {
      return (
        <Box
          component="a"
          href={file.url}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: "block",
            textDecoration: "none",
            color: "inherit",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2.5,
            overflow: "hidden",
            bgcolor: "#f8fafc",
            "&:hover": { borderColor: "primary.main" },
          }}
        >
          {cardBody}
        </Box>
      );
    }

    return (
      <Box
        component="button"
        type="button"
        onClick={() => showModal(<FeedbackAttachmentPreview file={file} />)}
        sx={{
          p: 0,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2.5,
          overflow: "hidden",
          cursor: "pointer",
          bgcolor: "#f8fafc",
          textAlign: "left",
          "&:hover": { borderColor: "primary.main" },
        }}
      >
        {cardBody}
      </Box>
    );
  }

  if (isPdf) {
    return (
      <Tooltip title="Open PDF in new tab">
        <Box
          component="a"
          href={file.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
          sx={{
            width: 36,
            height: 36,
            borderRadius: "8px",
            border: "1px solid",
            borderColor: "#fecaca",
            bgcolor: "#fef2f2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#dc2626",
            flexShrink: 0,
            textDecoration: "none",
            "&:hover": { borderColor: "#ef4444", bgcolor: "#fee2e2" },
          }}
        >
          <PictureAsPdfOutlinedIcon sx={{ fontSize: 18 }} />
        </Box>
      </Tooltip>
    );
  }

  return (
    <Tooltip title={`View ${typeLabel}`}>
      <Box
        component="button"
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          showModal(<FeedbackAttachmentPreview file={file} />);
        }}
        sx={{
          width: 36,
          height: 36,
          p: 0,
          borderRadius: "8px",
          border: "1px solid",
          borderColor: "divider",
          overflow: "hidden",
          cursor: "pointer",
          bgcolor: "#f1f5f9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "text.secondary",
          flexShrink: 0,
          "&:hover": { borderColor: "primary.main" },
        }}
      >
        {hasError ? (
          <FallbackIcon sx={{ fontSize: 18 }} />
        ) : (
          <Box
            component="img"
            src={file.url}
            alt=""
            onError={() => setHasError(true)}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        )}
      </Box>
    </Tooltip>
  );
}

export function FeedbackAttachmentPreview({
  file,
}: {
  file: FeedbackFile;
}) {
  const [hasError, setHasError] = React.useState(!isImageUrl(file.url));

  React.useEffect(() => {
    setHasError(!isImageUrl(file.url));
  }, [file.url]);

  return (
    <Box>
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center", pb: 2, pr: 4 }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {formatFileType(file.type || "Attachment Preview")}
        </Typography>
        {isImageUrl(file.url) && (
          <IconButton
            component="a"
            href={file.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open in new tab"
            size="small"
          >
            <OpenInNewOutlinedIcon fontSize="small" />
          </IconButton>
        )}
      </Stack>

      <Divider sx={{ mb: 2.5 }} />

      <Box
        sx={{
          textAlign: "center",
          bgcolor: "#f8fafc",
          borderRadius: 2.5,
          p: 2,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        {hasError ? (
          <Stack
            spacing={1.5}
            sx={{ py: 5, alignItems: "center", justifyContent: "center" }}
          >
            <BrokenImageOutlinedIcon
              sx={{ fontSize: 40, color: "text.secondary" }}
            />
            <Typography variant="body2" color="text.secondary">
              Unable to load attachment preview.
            </Typography>
            {isImageUrl(file.url) && (
              <Button
                component="a"
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="small"
                startIcon={<OpenInNewOutlinedIcon fontSize="small" />}
              >
                Open file URL
              </Button>
            )}
          </Stack>
        ) : (
          <Box
            component="img"
            src={file.url}
            alt=""
            onError={() => setHasError(true)}
            sx={{
              maxWidth: "100%",
              maxHeight: "65vh",
              borderRadius: 2,
              objectFit: "contain",
            }}
          />
        )}
      </Box>
    </Box>
  );
}

import { useCallback, useState } from "react";
import axios from "axios";
import { feedbackControllers } from "@/app/api/feedbackControllers";
import type { CreateFeedbackCommentRequest } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

function buildCommentFormData(body: CreateFeedbackCommentRequest): FormData {
  const formData = new FormData();
  formData.append("message", body.message);

  if (body.parentCommentIdentityId) {
    formData.append("parentCommentIdentityId", body.parentCommentIdentityId);
  }

  if (body.files && body.files.length > 0) {
    body.files.forEach((file) => {
      formData.append("files", file);
    });
  }

  return formData;
}

export const useCreateFeedbackComment = () => {
  const [loading, setLoading] = useState(false);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const createComment = useCallback(
    async (id: string, body: CreateFeedbackCommentRequest) => {
      if (!id) return null;

      setLoading(true);
      try {
        const formData = buildCommentFormData(body);
        const response = await feedbackControllers.createFeedbackComment(
          id,
          formData,
        );
        const payload = response.data;

        if (payload?.success === false) {
          showSnackbar(
            payload.message || "Failed to post comment",
            "error",
          );
          return null;
        }

        showSnackbar(
          payload?.message || "Comment added successfully",
          "success",
        );
        return payload;
      } catch (err) {
        const errorMessage = axios.isAxiosError<{ message?: string }>(err)
          ? err.response?.data?.message || err.message
          : err instanceof Error
            ? err.message
            : "Failed to post comment";

        showSnackbar(errorMessage, "error");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [showSnackbar],
  );

  return {
    loading,
    createComment,
  };
};

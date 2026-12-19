import { useCallback, useState } from "react";
import axios from "axios";
import { feedbackControllers } from "@/app/api/feedbackControllers";
import type { FeedbackStatus } from "@/lib/enum";
import type { UpdateFeedbackStatusData } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

export const useUpdateFeedbackStatus = () => {
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const updateStatus = useCallback(
    async (
      id: string,
      status: FeedbackStatus,
    ): Promise<UpdateFeedbackStatusData | null> => {
      if (!id) return null;

      setUpdatingId(id);
      try {
        const response = await feedbackControllers.updateFeedbackStatus(
          id,
          status,
        );
        const payload = response.data;

        if (!payload?.success) {
          showSnackbar(
            payload?.message || "Failed to update feedback status",
            "error",
          );
          return null;
        }

        showSnackbar(
          payload.message || "Feedback status updated successfully",
          "success",
        );
        return payload.data;
      } catch (err) {
        const errorMessage = axios.isAxiosError<{ message?: string }>(err)
          ? err.response?.data?.message || err.message
          : err instanceof Error
            ? err.message
            : "Failed to update feedback status";

        showSnackbar(errorMessage, "error");
        return null;
      } finally {
        setUpdatingId(null);
      }
    },
    [showSnackbar],
  );

  return {
    updatingId,
    updateStatus,
  };
};

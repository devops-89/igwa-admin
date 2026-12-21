import {
  type CreateFeedbackCommentRequest,
  type CreateFeedbackCommentResponse,
  UpdateFeedbackStatusResponse,
  type FeedbackDetailsResponse,
  type FeedbackListResponse,
  FeedbackCommentsResponse,
} from "@/lib/types";
import { userSecuredAPI } from "./config";
import { endPoints } from "./endPoints";
import { FeedbackStatus } from "@/lib/enum";

export const feedbackControllers = {
  getFeedbacks: async () => {
    try {
      const result = await userSecuredAPI.get<FeedbackListResponse>(
        endPoints.feedback.getAllFeedbacks(),
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  getFeedbackDetails: async (id: string) => {
    try {
      const result = await userSecuredAPI.get<FeedbackDetailsResponse>(
        endPoints.feedback.getFeedbackDetails(id),
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  updateFeedbackStatus: async (id: string, status: FeedbackStatus) => {
    try {
      const result = await userSecuredAPI.patch<UpdateFeedbackStatusResponse>(
        endPoints.feedback.updateStatus(id),
        { status },
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  createFeedbackComment: async (
    id: string,
    body: CreateFeedbackCommentRequest | FormData,
  ) => {
    try {
      const result = await userSecuredAPI.post<CreateFeedbackCommentResponse>(
        endPoints.feedback.createFeedbacksComments(id),
        body,
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  getFeedbackComments: async (
    id: string,
    parentCommentIdentityId?: string,
  ) => {
    try {
      const result = await userSecuredAPI.get<FeedbackCommentsResponse>(
        endPoints.feedback.getFeedbackComments(id, parentCommentIdentityId),
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
};

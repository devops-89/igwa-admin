import {
  ChatHistoryDetailsResponse,
  UserChatHistoryResponse,
  UserDetailsResponse,
  type PAGINATION_REQUEST,
  type UserListResponse,
  type UserRequest,
} from "@/lib/types";
import { userChatSecuredAPI, userSecuredAPI } from "./config";
import { endPoints } from "./endPoints";

export interface RegisterUserResponse {
  success?: boolean;
  statusCode?: number;
  message?: string;
  user?: unknown;
}

export const userControllers = {
  register: async (body: FormData | UserRequest) => {
    try {
      const result = await userSecuredAPI.post<RegisterUserResponse>(
        endPoints.users.register(),
        body,
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  userList: async (body: PAGINATION_REQUEST) => {
    try {
      const result = await userSecuredAPI.get<UserListResponse>(
        endPoints.users.getUserList(),
        {
          params: body,
        },
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  getUserProfile: async (id: string) => {
    try {
      const result = await userSecuredAPI.get<UserDetailsResponse>(
        endPoints.users.getUserProfile(id),
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  getUserChatHistory: async (
    userId: string,
    cursor: string | number,
    limit: number,
  ) => {
    try {
      const result = await userChatSecuredAPI.get<UserChatHistoryResponse>(
        endPoints.userChat.getChatList(userId, cursor, limit),
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  getChatDetails: async (userId: string, conversationId: string) => {
    try {
      let result = await userChatSecuredAPI.get<ChatHistoryDetailsResponse>(
        endPoints.userChat.getChatDetails(userId, conversationId),
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  getProfile: async () => {
    try {
      let result = await userSecuredAPI.get(endPoints.users.getMyDetails());
      return result;
    } catch (error) {
      throw error;
    }
  },
};

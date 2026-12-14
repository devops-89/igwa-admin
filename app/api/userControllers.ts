import type { PAGINATION_REQUEST, UserRequest } from "@/lib/types";
import { userSecuredAPI } from "./config";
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
        endPoints.users.register,
        body,
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  userList: async (body: PAGINATION_REQUEST) => {
    try {
      const result = await userSecuredAPI.get(endPoints.users.getUserList, {
        params: body,
      });
      return result;
    } catch (error) {
      throw error;
    }
  },
};

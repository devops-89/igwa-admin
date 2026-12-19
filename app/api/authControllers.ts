import type { LoginRequest, LoginResponse } from "@/lib/types";
import { authAPI } from "./config";
import { endPoints } from "./endPoints";

export const authControllers = {
  login: async (body: LoginRequest) => {
    try {
      const result = await authAPI.post<LoginResponse>(
        endPoints.auth.login(),
        body,
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
};

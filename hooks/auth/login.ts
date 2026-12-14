import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Cookies from "js-cookie";
import { authControllers } from "@/app/api/authControllers";
import type { LoginRequest } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

export const useLogin = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const loginUser = async (body: LoginRequest) => {
    setLoading(true);
    try {
      const response = await authControllers.login(body);
      const data = response.data;

      if (!data.success) {
        showSnackbar(data.message || "Login failed", "error");
        return data;
      }

      if (data.csrfToken) {
        Cookies.set("token", data.csrfToken, {
          expires: 7,
          path: "/",
          sameSite: "lax",
          secure:
            typeof window !== "undefined" &&
            window.location.protocol === "https:",
        });
      }

      showSnackbar(data.message || "Login successful", "success");
      router.push("/dashboard");
      return data;
    } catch (error) {
      const errorMessage = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      showSnackbar(errorMessage, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    loginUser,
  };
};

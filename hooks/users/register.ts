import { useState } from "react";
import axios from "axios";
import { userControllers } from "@/app/api/userControllers";
import type { UserRequest } from "@/lib/types";
import { useSnackbarStore } from "@/store/snackbarStore";

function buildUserFormData(body: UserRequest): FormData {
  const formData = new FormData();
  formData.append("firstName", body.firstName);
  formData.append("lastName", body.lastName);
  formData.append("email", body.email);
  formData.append("password", body.password);
  formData.append("role", body.role);
  formData.append("phone", body.phone);
  formData.append("countryCode", body.countryCode);

  if (body.userName?.trim()) {
    formData.append("userName", body.userName.trim());
  }

  if (body.profileImage) {
    formData.append("profileImage", body.profileImage);
  }

  return formData;
}

export const useRegisterUser = () => {
  const [loading, setLoading] = useState(false);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);

  const registerUser = async (body: UserRequest) => {
    setLoading(true);
    try {
      const formData = buildUserFormData(body);
      const response = await userControllers.register(formData);
      const data = response.data;

      if (data?.success === false) {
        showSnackbar(data.message || "Failed to add user", "error");
        return null;
      }

      showSnackbar(data?.message || "User added successfully", "success");
      return data;
    } catch (error) {
      const errorMessage = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : error instanceof Error
          ? error.message
          : "Failed to register user";

      showSnackbar(errorMessage, "error");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    registerUser,
  };
};

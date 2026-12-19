import * as yup from "yup";
import { matchIsValidTel } from "mui-tel-input";
import { USER_ROLE } from "@/lib/enum";

export const ALLOWED_USER_ROLES = [
  USER_ROLE.SUPER_ADMIN,
  USER_ROLE.ADMIN,
  USER_ROLE.DEVELOPER,
] as const;

export const loginValidationSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

export const addUserValidationSchema = yup.object({
  firstName: yup
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters")
    .required("First name is required"),
  lastName: yup
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters")
    .required("Last name is required"),
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  countryCode: yup
    .string()
    .trim()
    .required("Country code is required"),
  phone: yup
    .string()
    .trim()
    .required("Phone number is required")
    .test("valid-phone", "Enter a valid phone number", function (value) {
      const { countryCode } = this.parent as { countryCode?: string };
      return Boolean(value && matchIsValidTel(`${countryCode ?? ""}${value}`));
    }),
  role: yup
    .mixed<USER_ROLE>()
    .oneOf([...ALLOWED_USER_ROLES], "Select a valid role")
    .required("Role is required"),
  userName: yup
    .string()
    .trim()
    .optional()
    .test(
      "username-min",
      "Username must be at least 3 characters",
      (value) => !value || value.length >= 3,
    ),
  profileImage: yup
    .mixed<File | string>()
    .nullable()
    .optional()
    .test("valid-image", "Select a valid image file (up to 2 MB)", (value) => {
      if (!value) return true;
      if (typeof File !== "undefined" && value instanceof File) {
        return (
          value.type.startsWith("image/") && value.size <= 2 * 1024 * 1024
        );
      }
      if (typeof value === "string") {
        if (value.startsWith("data:image/")) return true;
        return yup.string().url().isValidSync(value);
      }
      return false;
    }),
});

export const feedbackCommentValidationSchema = yup.object({
  message: yup
    .string()
    .trim()
    .min(2, "Message must be at least 2 characters")
    .required("Message is required"),
  files: yup
    .array()
    .of(yup.mixed<File>().required())
    .max(5, "You can upload up to 5 files")
    .optional(),
});

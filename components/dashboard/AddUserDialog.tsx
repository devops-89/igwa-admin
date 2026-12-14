"use client";

import * as React from "react";
import { useFormik } from "formik";
import { MuiTelInput } from "mui-tel-input";
import Autocomplete from "@mui/material/Autocomplete";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import FormHelperText from "@mui/material/FormHelperText";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { USER_ROLE } from "@/lib/enum";
import type { UserRequest } from "@/lib/types";
import {
  ALLOWED_USER_ROLES,
  addUserValidationSchema,
} from "@/lib/validation";

const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

interface AddUserDialogProps {
  open: boolean;
  loading?: boolean;
  onClose: () => void;
  onAddUser: (values: UserRequest) => Promise<boolean>;
}

function formatRoleLabel(role: string): string {
  return role
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function AddUserDialog({
  open,
  loading = false,
  onClose,
  onAddUser,
}: AddUserDialogProps) {
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [telValue, setTelValue] = React.useState("+91");
  const [showPassword, setShowPassword] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const [selectedFileName, setSelectedFileName] = React.useState<string | null>(
    null,
  );
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const [uploadError, setUploadError] = React.useState<string | null>(null);

  React.useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const resetLocalState = () => {
    setTelValue("+91");
    setShowPassword(false);
    setIsDragging(false);
    setSelectedFileName(null);
    setPreviewUrl(null);
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formik = useFormik<UserRequest>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      role: USER_ROLE.ADMIN,
      phone: "",
      countryCode: "+91",
      userName: "",
      profileImage: null,
    },
    validationSchema: addUserValidationSchema,
    onSubmit: async (values, helpers) => {
      const payload: UserRequest = {
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        password: values.password,
        role: values.role,
        phone: values.phone.trim(),
        countryCode: values.countryCode.trim(),
        ...(values.userName?.trim()
          ? { userName: values.userName.trim() }
          : {}),
        ...(values.profileImage ? { profileImage: values.profileImage } : {}),
      };

      const ok = await onAddUser(payload);
      if (ok) {
        helpers.resetForm();
        resetLocalState();
        onClose();
      }
    },
  });

  const handleFileSelect = (file: File | undefined) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid image file (PNG, JPG, WEBP, GIF).");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setUploadError("Image must be 2 MB or smaller.");
      return;
    }

    setUploadError(null);
    formik.setFieldValue("profileImage", file);
    formik.setFieldTouched("profileImage", true, false);
    setSelectedFileName(file.name);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    formik.setFieldValue("profileImage", null);
    setSelectedFileName(null);
    setPreviewUrl(null);
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDialogClose = () => {
    if (loading) return;
    formik.resetForm();
    resetLocalState();
    onClose();
  };

  const imageErrorMessage =
    uploadError ||
    (formik.touched.profileImage ? formik.errors.profileImage : undefined);

  return (
    <Dialog
      open={open}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: { borderRadius: 3 },
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1.5,
                bgcolor: "#eff6ff",
                color: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PersonAddOutlinedIcon fontSize="small" />
            </Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Add New User
            </Typography>
          </Stack>
          <IconButton
            aria-label="Close dialog"
            onClick={handleDialogClose}
            disabled={loading}
            size="small"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>
      </DialogTitle>

      <Box component="form" noValidate onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Stack spacing={2.25}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                id="add-user-firstName"
                name="firstName"
                label="First Name"
                placeholder="e.g. Aarav"
                fullWidth
                required
                autoFocus
                value={formik.values.firstName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={Boolean(
                  formik.touched.firstName && formik.errors.firstName,
                )}
                helperText={
                  formik.touched.firstName && formik.errors.firstName
                }
              />

              <TextField
                id="add-user-lastName"
                name="lastName"
                label="Last Name"
                placeholder="e.g. Kapoor"
                fullWidth
                required
                value={formik.values.lastName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={Boolean(
                  formik.touched.lastName && formik.errors.lastName,
                )}
                helperText={formik.touched.lastName && formik.errors.lastName}
              />
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                id="add-user-email"
                name="email"
                label="Email"
                type="email"
                placeholder="e.g. aarav@igwa.com"
                fullWidth
                required
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={Boolean(formik.touched.email && formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />

              <TextField
                id="add-user-userName"
                name="userName"
                label="Username (Optional)"
                placeholder="e.g. aarav_k"
                fullWidth
                value={formik.values.userName ?? ""}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={Boolean(
                  formik.touched.userName && formik.errors.userName,
                )}
                helperText={formik.touched.userName && formik.errors.userName}
              />
            </Box>

            <TextField
              id="add-user-password"
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Minimum 8 characters"
              fullWidth
              required
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.password && formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        onClick={() => setShowPassword((prev) => !prev)}
                        onMouseDown={(event) => event.preventDefault()}
                        edge="end"
                        size="small"
                      >
                        {showPassword ? (
                          <VisibilityOffIcon fontSize="small" />
                        ) : (
                          <VisibilityIcon fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <MuiTelInput
                id="add-user-phone"
                name="phone"
                label="Phone Number"
                defaultCountry="IN"
                fullWidth
                required
                value={telValue}
                onChange={(value, info) => {
                  setTelValue(value);
                  formik.setFieldValue(
                    "countryCode",
                    info.countryCallingCode
                      ? `+${info.countryCallingCode}`
                      : "",
                  );
                  formik.setFieldValue("phone", info.nationalNumber ?? "");
                }}
                onBlur={() => formik.setFieldTouched("phone", true)}
                error={Boolean(formik.touched.phone && formik.errors.phone)}
                helperText={formik.touched.phone && formik.errors.phone}
              />

              <Autocomplete
                id="add-user-role"
                options={ALLOWED_USER_ROLES}
                value={
                  ALLOWED_USER_ROLES.includes(
                    formik.values.role as (typeof ALLOWED_USER_ROLES)[number],
                  )
                    ? formik.values.role
                    : null
                }
                onChange={(_event, newValue) => {
                  formik.setFieldValue("role", newValue ?? "");
                }}
                onBlur={() => formik.setFieldTouched("role", true)}
                getOptionLabel={(option) => formatRoleLabel(option)}
                isOptionEqualToValue={(option, value) => option === value}
                fullWidth
                renderInput={(params) => (
                  <TextField
                    {...params}
                    name="role"
                    label="Role"
                    placeholder="Select role"
                    required
                    error={Boolean(formik.touched.role && formik.errors.role)}
                    helperText={formik.touched.role && formik.errors.role}
                  />
                )}
              />
            </Box>

            <Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mb: 0.75, fontWeight: 500 }}
              >
                Profile Picture (Optional)
              </Typography>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(event) => {
                  handleFileSelect(event.target.files?.[0]);
                }}
              />

              {formik.values.profileImage ? (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{
                    p: 1.5,
                    borderRadius: 2.5,
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: "#f8fafc",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center", minWidth: 0 }}
                  >
                    <Avatar
                      src={previewUrl ?? undefined}
                      alt="Profile preview"
                      sx={{ width: 44, height: 44 }}
                    />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                        {selectedFileName || "Uploaded image"}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Ready to upload
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={0.5}>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => fileInputRef.current?.click()}
                      sx={{
                        borderColor: "divider",
                        color: "text.primary",
                        fontSize: "0.75rem",
                      }}
                    >
                      Change
                    </Button>
                    <IconButton
                      aria-label="Remove profile picture"
                      size="small"
                      color="error"
                      onClick={handleRemoveImage}
                    >
                      <DeleteOutlineOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </Stack>
              ) : (
                <Box
                  role="button"
                  tabIndex={0}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={(event) => {
                    event.preventDefault();
                    setIsDragging(false);
                  }}
                  onDrop={(event) => {
                    event.preventDefault();
                    setIsDragging(false);
                    handleFileSelect(event.dataTransfer.files?.[0]);
                  }}
                  sx={{
                    p: 2.5,
                    borderRadius: 2.5,
                    border: "1.5px dashed",
                    borderColor: imageErrorMessage
                      ? "error.main"
                      : isDragging
                        ? "primary.main"
                        : "divider",
                    bgcolor: isDragging ? "#eff6ff" : "#fafafa",
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "border-color 0.15s ease, background-color 0.15s ease",
                    "&:hover": {
                      borderColor: imageErrorMessage
                        ? "error.main"
                        : "primary.main",
                      bgcolor: "#f8fafc",
                    },
                  }}
                >
                  <CloudUploadOutlinedIcon
                    sx={{
                      fontSize: 28,
                      color: isDragging ? "primary.main" : "text.secondary",
                      mb: 0.5,
                    }}
                  />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    Drag &amp; drop a picture here, or{" "}
                    <Box
                      component="span"
                      sx={{ color: "primary.main", fontWeight: 600 }}
                    >
                      browse
                    </Box>
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    PNG, JPG, WEBP or GIF up to 2 MB
                  </Typography>
                </Box>
              )}

              {imageErrorMessage && (
                <FormHelperText error sx={{ mx: 0.5 }}>
                  {imageErrorMessage}
                </FormHelperText>
              )}
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={handleDialogClose}
            disabled={loading}
            color="inherit"
            sx={{ color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            startIcon={
              loading ? <CircularProgress size={16} color="inherit" /> : null
            }
          >
            {loading ? "Adding..." : "Add User"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import ListItemIcon from "@mui/material/ListItemIcon";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SearchIcon from "@mui/icons-material/Search";
import ViewSidebarOutlinedIcon from "@mui/icons-material/ViewSidebarOutlined";

interface DashboardTopbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onToggleSidebar: () => void;
}

export default function DashboardTopbar({
  searchQuery,
  onSearchChange,
  onToggleSidebar,
}: DashboardTopbarProps) {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const searchInputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <Box
      component="header"
      sx={{
        height: 64,
        px: { xs: 2, sm: 3 },
        bgcolor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <IconButton
        aria-label="Toggle sidebar"
        onClick={onToggleSidebar}
        size="small"
        sx={{
          border: "1px solid transparent",
          color: "text.secondary",
          "&:hover": { bgcolor: "#f3f4f6" },
        }}
      >
        <ViewSidebarOutlinedIcon fontSize="small" />
      </IconButton>

      <Box
        sx={{
          flex: 1,
          maxWidth: 460,
          mx: "auto",
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 1.5,
          py: 0.65,
          borderRadius: 2.5,
          bgcolor: "#f9fafb",
          border: "1px solid",
          borderColor: "divider",
          "&:focus-within": {
            bgcolor: "#ffffff",
            borderColor: "primary.main",
          },
        }}
      >
        <SearchIcon sx={{ fontSize: 18, color: "text.secondary" }} />
        <InputBase
          inputRef={searchInputRef}
          placeholder="Search newly registered users..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          inputProps={{ "aria-label": "Search newly registered users" }}
          sx={{ flex: 1, fontSize: "0.875rem" }}
        />
        <Box
          sx={{
            display: { xs: "none", sm: "inline-flex" },
            alignItems: "center",
            px: 0.75,
            py: 0.2,
            borderRadius: 1,
            bgcolor: "#ffffff",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontSize: "0.7rem",
              fontWeight: 600,
              color: "text.secondary",
              lineHeight: 1.2,
            }}
          >
            ⌘ K
          </Typography>
        </Box>
      </Box>

      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <IconButton
          aria-label="Notifications"
          size="small"
          sx={{ color: "text.secondary" }}
        >
          <Badge
            variant="dot"
            color="error"
            overlap="circular"
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <NotificationsNoneOutlinedIcon fontSize="small" />
          </Badge>
        </IconButton>

        <IconButton
          aria-label="Account menu"
          onClick={(event) => setAnchorEl(event.currentTarget)}
          size="small"
          sx={{ p: 0.25 }}
        >
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            variant="dot"
            sx={{
              "& .MuiBadge-badge": {
                bgcolor: "#10b981",
                color: "#10b981",
                boxShadow: "0 0 0 2px #ffffff",
              },
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: "#1e40af",
                fontSize: "0.8rem",
                fontWeight: 600,
              }}
            >
              IA
            </Avatar>
          </Badge>
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          slotProps={{
            paper: {
              elevation: 2,
              sx: {
                mt: 1,
                minWidth: 180,
                borderRadius: 2.5,
                border: "1px solid",
                borderColor: "divider",
              },
            },
          }}
        >
          <MenuItem disabled>
            <ListItemIcon>
              <PersonOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Admin User
            </Typography>
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              router.push("/");
            }}
          >
            <ListItemIcon>
              <LogoutOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <Typography variant="body2">Sign out</Typography>
          </MenuItem>
        </Menu>
      </Stack>
    </Box>
  );
}

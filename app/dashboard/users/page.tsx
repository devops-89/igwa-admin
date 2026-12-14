import type { Metadata } from "next";
import UsersPageView from "@/components/dashboard/UsersPageView";

export const metadata: Metadata = {
  title: "Users | IGWA Admin",
  description: "Manage IGWA Admin users",
};

export default function UsersPage() {
  return <UsersPageView />;
}

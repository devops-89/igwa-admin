import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign In | IGWA Admin",
  description: "Sign in to the IGWA Admin portal",
};

export default function Home() {
  return <LoginForm />;
}

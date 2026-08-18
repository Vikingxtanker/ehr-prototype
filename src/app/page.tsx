import type { Metadata } from "next";

import LoginOne from "@/components/ui/login-1";

export const metadata: Metadata = {
  title: "Sign In — Anexra EHR",
  description: "Electronic Health Record Prototype",
};

export default function Home() {
  return <LoginOne />;
}

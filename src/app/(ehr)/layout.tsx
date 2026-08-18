"use client";

import { useEffect, type ReactNode } from "react";

import { useRouter } from "next/navigation";

import AppSidebar from "@/components/layout/AppSidebar";
import AppHeader from "@/components/layout/AppHeader";
import { SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getSession, initSession, useDemoSession } from "@/lib/auth/demo-auth";

export default function EHRLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();

  const session = useDemoSession();

  useEffect(() => {
    initSession();

    if (getSession() === null) {
      router.replace("/");
    }
  }, [router]);

  if (!session) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f4efee]">
        <p className="text-sm text-[#9d8f91]">Checking session...</p>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <SidebarProvider>
        <div className="flex h-screen w-full bg-[#f7f5f4]">

        {/* Sidebar */}

        <AppSidebar
          role={session.navigationRole}
          user={{
            name: session.name,
            email: session.email,
          }}
        />

        {/* Main Content */}

        <div className="flex min-w-0 flex-1 flex-col">

          <AppHeader
            user={{
              name: session.name,
              role: session.role,
            }}
          />

          {/* Page */}

          <main
            className="
              flex-1
              overflow-y-auto
              bg-[#f7f5f4]
              [background-image:radial-gradient(circle_at_20%_30%,rgba(199,157,161,0.045),transparent_35%),radial-gradient(circle_at_80%_60%,rgba(135,86,91,0.03),transparent_32%)]
              p-4
              sm:p-8
            "
          >
            {children}
          </main>

        </div>

        </div>

      </SidebarProvider>
    </TooltipProvider>
  );
}

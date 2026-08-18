"use client";

import { useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { ChevronLeft, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { logout } from "@/lib/auth/demo-auth";
import { cn } from "@/lib/utils";
import { navigation, type NavGroup, type UserRole } from "./navigation";

interface AppSidebarProps {
  role: UserRole;
  user: {
    name: string;
    email: string;
  };
}

const GROUPS: Array<{ key: NavGroup; label: string }> = [
  { key: "main", label: "Main" },
  { key: "clinical", label: "Clinical" },
  { key: "administration", label: "Administration" },
];

export default function AppSidebar({
  role,
  user,
}: AppSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const { isMobile, state, setOpen, toggleSidebar } = useSidebar();

  const [persistentOpen, setPersistentOpen] = useState(true);

  const tempOpenRef = useRef(false);

  function handleMouseEnter() {
    if (state === "collapsed") {
      tempOpenRef.current = true;

      setOpen(true);
    }
  }

  function handleMouseLeave() {
    if (tempOpenRef.current) {
      tempOpenRef.current = false;

      setOpen(false);
    }
  }

  function handleArrowMouseEnter() {
    if (state === "collapsed") {
      tempOpenRef.current = true;

      setOpen(true);
    }
  }

  function handleArrowMouseLeave() {
    if (tempOpenRef.current) {
      tempOpenRef.current = false;

      setOpen(false);
    }
  }

  function handleArrowClick() {
    if (tempOpenRef.current) {
      tempOpenRef.current = false;

      setPersistentOpen(true);

      setOpen(true);

      return;
    }

    setPersistentOpen((prev) => !prev);

    toggleSidebar();
  }

  function handleLogout() {
    logout();

    router.replace("/");
  }

  function isActive(href: string) {
    if (href === "/patients") {
      return pathname.startsWith("/patients");
    }

    return pathname === href;
  }

  return (
    <Sidebar
      collapsible="icon"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="z-40 border-r border-[rgba(148,163,184,0.14)] bg-[rgba(244,246,250,0.92)] backdrop-blur-[16px]"
    >
      {/* Collapse toggle (between sidebar and topbar) */}

      {!isMobile && (
        <div
          className="absolute top-[12px] -right-[16px] z-[999]"
          onMouseEnter={handleArrowMouseEnter}
          onMouseLeave={handleArrowMouseLeave}
        >
          <Button
            onClick={handleArrowClick}
            variant="outline"
            size="icon"
            aria-label="Toggle Sidebar"
            className="h-8 w-8 cursor-pointer rounded-md border-[rgba(148,163,184,0.14)] bg-[rgba(248,250,253,0.88)] shadow-sm backdrop-blur-sm hover:bg-white/60"
          >
            <ChevronLeft
              className={cn(
                "h-4 w-4 transition-transform ease-in-out duration-700",
                persistentOpen ? "rotate-0" : "rotate-180",
              )}
            />
          </Button>
        </div>
      )}

      {/* Logo */}

      <SidebarHeader className="border-b border-[rgba(148,163,184,0.14)] px-4 py-5 group-data-[collapsible=icon]:hidden">
        <Image
          src="/anexra-wordmark.svg"
          alt="Anexra"
          width={170}
          height={42}
          priority
          className="h-auto w-auto"
        />

        <p className="text-sm text-[#7d7372]">
          Electronic Healthcare Record
        </p>
      </SidebarHeader>

      {/* Navigation */}

      <SidebarContent>
        {GROUPS.map((group) => {
          const items = navigation.filter(
            (item) => item.group === group.key && item.roles.includes(role),
          );

          if (items.length === 0) return null;

          return (
            <SidebarGroup key={group.key}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>

              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => {
                    const Icon = item.icon;

                    if (item.comingSoon) {
                      return (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton
                            disabled
                            tooltip={item.title}
                            className="h-11 rounded-xl text-sm text-[#b0adb0]"
                          >
                            <Icon />

                            <span>{item.title}</span>

                            <SidebarMenuBadge className="bg-[rgba(148,163,184,0.10)] text-[#9d8f91]">
                              Soon
                            </SidebarMenuBadge>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    }

                    const active = isActive(item.href);

                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          asChild
                          isActive={active}
                          tooltip={item.title}
                          className={cn(
                            "h-11 rounded-xl text-sm",
                            active &&
                              "bg-[linear-gradient(90deg,rgba(135,86,91,0.10)_0%,rgba(199,157,161,0.06)_100%)] border border-[rgba(135,86,91,0.12)] text-[#4C1711] font-medium shadow-none data-active:text-[#4C1711] hover:bg-[linear-gradient(90deg,rgba(135,86,91,0.10)_0%,rgba(199,157,161,0.06)_100%)] hover:text-[#4C1711] data-active:hover:text-[#4C1711]",
                          )}
                        >
                          <Link href={item.href}>
                            <Icon />

                            <span>{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>

      {/* Footer */}

      <SidebarFooter className="border-t border-[rgba(148,163,184,0.14)] p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="group-data-[collapsible=icon]:hidden flex flex-col gap-0.5 px-2 py-1.5">
              <p className="text-sm font-semibold text-[#2b2221]">
                {user.name}
              </p>

              <p className="text-xs text-[#7d7372]">
                {user.email}
              </p>
            </div>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout}
              className="h-11 rounded-xl text-sm text-[#7d7372] hover:text-[#2b2221]"
            >
              <LogOut />

              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

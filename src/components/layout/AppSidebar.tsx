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
      variant="floating"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="z-40 [&_[data-slot=sidebar-inner]]:rounded-2xl [&_[data-slot=sidebar-inner]]:border [&_[data-slot=sidebar-inner]]:border-white/10 [&_[data-slot=sidebar-inner]]:bg-black/20 [&_[data-slot=sidebar-inner]]:text-white [&_[data-slot=sidebar-inner]]:shadow-2xl [&_[data-slot=sidebar-inner]]:backdrop-blur-xl"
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
            className="h-8 w-8 cursor-pointer rounded-md border-white/10 bg-black/30 text-white shadow-md backdrop-blur-xl hover:bg-black/50 hover:text-white"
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

      <SidebarHeader className="border-b border-white/10 px-4 py-5 group-data-[collapsible=icon]:hidden">
        <Image
          src="/anexra-wordmark.svg"
          alt="Anexra"
          width={170}
          height={42}
          priority
          className="h-auto w-auto"
        />

        <p className="text-sm text-white/60">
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
              <SidebarGroupLabel className="text-white/50">{group.label}</SidebarGroupLabel>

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
                            className="h-11 rounded-xl text-sm text-white/40"
                          >
                            <Icon />

                            <span>{item.title}</span>

                            <SidebarMenuBadge className="bg-white/10 text-white/50">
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
                            "h-11 rounded-xl text-sm text-white/70 hover:bg-white/10 hover:text-white",
                            active &&
                              "border border-white/10 bg-[linear-gradient(90deg,rgba(199,157,161,0.28)_0%,rgba(135,86,91,0.18)_100%)] font-medium text-white shadow-none hover:bg-[linear-gradient(90deg,rgba(199,157,161,0.32)_0%,rgba(135,86,91,0.22)_100%)] hover:text-white data-active:hover:text-white",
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

      <SidebarFooter className="border-t border-white/10 p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="group-data-[collapsible=icon]:hidden flex flex-col gap-0.5 px-2 py-1.5">
              <p className="text-sm font-semibold text-white">
                {user.name}
              </p>

              <p className="text-xs text-white/60">
                {user.email}
              </p>
            </div>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout}
              className="h-11 rounded-xl text-sm text-white/70 hover:bg-white/10 hover:text-white"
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

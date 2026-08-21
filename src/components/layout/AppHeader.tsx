"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Bell, CalendarDays, Search } from "lucide-react";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";

interface AppHeaderProps {
  user?: {
    name: string;
    role: string;
  };
}

export default function AppHeader({
  user,
}: AppHeaderProps) {
  const router = useRouter();

  return (
    <header
      className="
        sticky
        top-0
        z-30
        mx-2
        mt-2
        flex
        h-20
        items-center
        justify-between
        rounded-2xl
        border
        border-white/10
        bg-black/20
        px-4
        text-white
        backdrop-blur-xl
        sm:px-8
      "
    >
      {/* Left */}

      <div className="flex items-center gap-4">

        <div className="flex items-center gap-3">

          <SidebarTrigger className="rounded-xl text-white/70 hover:bg-white/10 hover:text-white lg:hidden" />

          <Image
            src="/anexra-wordmark.svg"
            alt="Anexra"
            width={120}
            height={30}
            className="h-auto w-auto lg:hidden"
          />

        </div>

      </div>

      {/* Right */}

      <div className="flex items-center gap-4">

        {/* Search */}

        <div className="relative hidden xl:block">

          <Search
            className="absolute z-10 left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
          />

          <Input
            placeholder="Search patients, UHID..."
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                router.push("/patients");
              }
            }}
            className="
              h-11
              w-80
              rounded-2xl
              border-white/10
              bg-black/20
              pl-11
              text-white
              placeholder:text-white/40
              backdrop-blur-xl
              focus-visible:border-white/25
              focus-visible:ring-1
              focus-visible:ring-white/20
            "
          />

        </div>

        {/* Date */}

        <div className="hidden items-center gap-2 rounded-2xl border border-white/10 bg-black/20 px-4 py-2 backdrop-blur-xl lg:flex">

          <CalendarDays className="h-4 w-4 text-[#c79da1]" />

          <span className="text-sm font-medium text-white/70">
            {format(new Date(), "dd MMM yyyy")}
          </span>

        </div>

        {/* Notifications */}

        <Button
          variant="ghost"
          size="icon"
          className="relative rounded-2xl text-white/70 hover:bg-white/10 hover:text-white"
        >
          <Bell className="h-5 w-5 text-[#7d7372]" />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </Button>

        {/* User */}

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-2 backdrop-blur-xl">

          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-gradient-to-br
              from-[#6a2f33]
              to-[#4c1711]
              text-sm
              font-bold
              text-white
            "
          >
            {user?.name?.charAt(0) ?? "A"}
          </div>

          <div className="hidden text-left md:block">

            <p className="font-semibold text-white">
              {user?.name ?? "User"}
            </p>

            <p className="text-sm text-white/60">
              {user?.role ?? "Role"}
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}

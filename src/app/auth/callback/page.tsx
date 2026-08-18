"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    const handleAuthCallback = async () => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error || !session) {
          router.replace("/");
          return;
        }

        router.replace("/dashboard");

      } catch (error) {
        console.error(
          "CALLBACK ERROR:",
          error
        );

        router.replace(
          "/"
        );
      }
    };

    // slight delay lets supabase
    // restore hash session
    setTimeout(() => {
      handleAuthCallback();
    }, 1000);

  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0F0F0F] text-white">
      <p className="text-lg font-medium">
        Verifying your email...
      </p>
    </div>
  );
}
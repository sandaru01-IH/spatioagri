"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PortalDashboard } from "@/components/portal-dashboard";
import { getAuth, type User } from "@/lib/auth";

export default function PortalPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const authUser = getAuth();
    if (!authUser) {
      router.push("/portal/login");
      return;
    }
    setUser(authUser);
    setIsLoading(false);
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return <PortalDashboard user={user} />;
}

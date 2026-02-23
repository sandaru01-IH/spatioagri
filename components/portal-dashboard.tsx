"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { clearAuth } from "@/lib/auth";
import { LogOut, User as UserIcon, Building2 } from "lucide-react";
import { useState } from "react";

interface User {
  email: string;
  name?: string;
}

interface PortalDashboardProps {
  user: User;
}

export function PortalDashboard({ user }: PortalDashboardProps) {
  const router = useRouter();
  const [selectedTenant, setSelectedTenant] = useState("Main Estate");

  const handleLogout = () => {
    clearAuth();
    router.push("/portal/login");
    router.refresh();
  };

  const metrics = [
    { label: "Active Fields", value: "124", change: "+5 this month" },
    { label: "Tasks This Week", value: "342", change: "87% complete" },
    { label: "Harvest Volume", value: "2,450 kg", change: "Last 30 days" },
    { label: "Compliance Status", value: "98%", change: "All current" },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 w-full border-b bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-agri-green">SpatioAgri Portal</h1>
              <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                <Building2 className="h-4 w-4" />
                <span>{selectedTenant}</span>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2">
                  <UserIcon className="h-4 w-4" />
                  <span className="hidden md:inline">{user.email}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back</h2>
          <p className="text-muted-foreground">
            Here&apos;s an overview of your operation
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-1">{metric.value}</div>
                <p className="text-xs text-muted-foreground">{metric.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tenant Switcher (Mock) */}
        <Card>
          <CardHeader>
            <CardTitle>Tenant Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Multi-tenant functionality is configured. You can switch between
              tenants or manage tenant settings here. (This is a placeholder
              for future tenant management features.)
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">Current Tenant:</span>
              <span className="text-sm text-muted-foreground">
                {selectedTenant}
              </span>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

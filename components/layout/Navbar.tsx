"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { Code2, Plus, Search, X, LogOut, User, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { useSnippetStore } from "@/features/snippet/store/snippet-store";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { useDebounce } from "../useDenounce";

interface DashboardNavbarProps {
  onNewSnippet: () => void;
}

export function DashboardNavbar({ onNewSnippet }: DashboardNavbarProps) {
  const { searchQuery, setSearchQuery } = useSnippetStore();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const logoutMutation = useLogout();

  const { data: profile } = useCurrentUser();
  const setProfile = useAuthStore((s) => s.setProfile);

  console.log("Profile", profile);

  useEffect(() => {
    setProfile(profile ?? null);
  }, [profile, setProfile]);

  // Debounce search → store
  useDebounce(localSearch, 300, setSearchQuery);

  const handleClear = useCallback(() => {
    setLocalSearch("");
    setSearchQuery("");
  }, [setSearchQuery]);

  const initials =
    profile?.display_name
      ?.split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) ?? "?";

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 h-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center gap-3 sm:gap-4">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center shadow-sm shadow-orange-200">
            <Code2 className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-gray-900 text-sm hidden sm:block tracking-tight">
            SnippetVault
          </span>
        </Link>

        {/* Search — hidden on mobile, shown md+ */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          <Input
            type="text"
            placeholder="Search snippets..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-8 pr-8 h-8 bg-gray-50 border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 rounded-lg focus-visible:ring-1 focus-visible:ring-orange-400 focus-visible:border-orange-400"
          />
          {localSearch && (
            <button
              onClick={handleClear}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Mobile search icon */}
          <button className="md:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
            <Search className="w-4 h-4" />
          </button>

          {/* New Snippet */}
          <Button
            onClick={onNewSnippet}
            size="sm"
            className="h-8 px-3 bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold rounded-lg shadow-sm shadow-orange-200 gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span className="hidden sm:block">New Snippet</span>
            <span className="sm:hidden">New</span>
          </Button>

          {/* Avatar dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-8 h-8 rounded-full bg-orange-100 border-2 border-orange-200 flex items-center justify-center text-orange-600 font-bold text-xs hover:border-orange-400 transition-colors shrink-0">
                {initials}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel className="font-normal">
                <p className="font-semibold text-sm text-gray-900 truncate">
                  {profile?.display_name}
                </p>
                <p className="text-xs text-gray-500 truncate mt-0.5">
                  @{profile?.username}
                </p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link
                  href={`/u/${profile?.username}`}
                  className="cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 mr-2" />
                  Public profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="w-3.5 h-3.5 mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => logoutMutation.mutate()}
                className="text-red-500 focus:text-red-500 focus:bg-red-50 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 mr-2" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

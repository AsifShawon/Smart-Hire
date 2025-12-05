"use client";

import { useEffect, useState } from "react";
import { Bell, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Navbar() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const userData = JSON.parse(userStr);
      setUser({
        name: userData.name,
        email: userData.email
      });
    }
  }, []);

  return (
    <header className="h-16 border-b border-zinc-800/50 bg-zinc-900/30 backdrop-blur-xl px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input
            placeholder="Search workers, jobs..."
            className="pl-10 bg-zinc-900/50"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-xl hover:bg-zinc-800/50 transition-colors relative">
          <Bell className="w-5 h-5 text-zinc-400" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-cyan-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-zinc-800/50 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="text-sm">
            <p className="font-medium text-zinc-200">{user?.name || 'User'}</p>
            <p className="text-xs text-zinc-500">{user?.email || 'user@example.com'}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Search,
  MoreVertical,
  Mail,
  Shield,
  ShieldCheck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockUsers } from "@/lib/data";

const roleConfig = {
  admin: { icon: ShieldCheck, color: "text-primary", bg: "bg-primary/10" },
  customer: { icon: User, color: "text-cyan-400", bg: "bg-cyan-400/10" },
  courier: { icon: Shield, color: "text-amber-400", bg: "bg-amber-400/10" },
};

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Users</h1>
          <p className="text-muted-foreground">Manage user accounts and roles</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Users className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-card border-border max-w-md"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredUsers.map((user, index) => {
          const RoleIcon = roleConfig[user.role as keyof typeof roleConfig]?.icon || User;
          const roleColor = roleConfig[user.role as keyof typeof roleConfig]?.color || "text-gray-400";
          const roleBg = roleConfig[user.role as keyof typeof roleConfig]?.bg || "bg-gray-400/10";

          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-border bg-card p-4 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-cyan-500/20 text-lg font-bold text-primary">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{user.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {user.email}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${roleBg} ${roleColor}`}
                >
                  <RoleIcon className="h-3 w-3" />
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {user.totalOrders} orders
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

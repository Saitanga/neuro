"use client";

import { motion } from "framer-motion";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  DollarSign,
  TrendingUp,
  MapPin,
  Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const stats = [
  {
    label: "Active Deliveries",
    value: "5",
    icon: Truck,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    label: "Completed Today",
    value: "12",
    icon: CheckCircle,
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    label: "Pending Pickup",
    value: "3",
    icon: Clock,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    label: "Today&apos;s Earnings",
    value: "₱1,250",
    icon: DollarSign,
    color: "text-primary",
    bg: "bg-primary/10",
  },
];

const activeDeliveries = [
  {
    id: "ORD-001",
    customer: "Maria Santos",
    address: "123 Ayala Ave, Makati City",
    status: "out_for_delivery",
    eta: "15 mins",
  },
  {
    id: "ORD-002",
    customer: "John Reyes",
    address: "456 BGC, Taguig City",
    status: "picked_up",
    eta: "45 mins",
  },
  {
    id: "ORD-003",
    customer: "Ana Cruz",
    address: "789 Ortigas, Pasig City",
    status: "pending_pickup",
    eta: "1 hour",
  },
];

export default function CourierDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Good Morning, Juan!
        </h1>
        <p className="text-muted-foreground">
          You have 5 deliveries scheduled for today
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2.5 ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 rounded-xl border border-border bg-card"
        >
          <div className="flex items-center justify-between border-b border-border p-4">
            <h2 className="text-lg font-semibold text-foreground">
              Active Deliveries
            </h2>
            <Link href="/courier/deliveries">
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </Link>
          </div>
          <div className="divide-y divide-border">
            {activeDeliveries.map((delivery, index) => (
              <motion.div
                key={delivery.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-4 p-4 hover:bg-muted/20 transition-colors"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground truncate">
                      {delivery.customer}
                    </p>
                    <span className="text-xs font-mono text-muted-foreground">
                      {delivery.id}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 truncate">
                    <MapPin className="h-3 w-3 shrink-0" />
                    {delivery.address}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-medium text-primary">{delivery.eta}</p>
                  <p className="text-xs text-muted-foreground">ETA</p>
                </div>
                <Button size="sm" className="bg-primary hover:bg-primary/90 shrink-0">
                  <Navigation className="h-4 w-4" />
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-xl border border-border bg-card"
        >
          <div className="border-b border-border p-4">
            <h2 className="text-lg font-semibold text-foreground">
              Performance
            </h2>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Rating</span>
              <span className="text-foreground font-medium">4.9 / 5.0</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-primary to-cyan-400" />
            </div>
            <div className="pt-4 border-t border-border space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">On-time deliveries</span>
                <span className="text-green-400">98%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total deliveries</span>
                <span className="text-foreground">1,247</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">This week</span>
                <span className="text-foreground flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-green-400" />
                  +23%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

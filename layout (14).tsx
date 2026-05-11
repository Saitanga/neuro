"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  MapPin,
  Phone,
  Navigation,
  CheckCircle,
  Clock,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const deliveries = [
  {
    id: "ORD-001",
    customer: "Maria Santos",
    phone: "+63 912 345 6789",
    address: "123 Ayala Ave, Makati City, Metro Manila",
    items: 3,
    status: "out_for_delivery",
    priority: "high",
  },
  {
    id: "ORD-002",
    customer: "John Reyes",
    phone: "+63 923 456 7890",
    address: "456 BGC High Street, Taguig City, Metro Manila",
    items: 1,
    status: "picked_up",
    priority: "normal",
  },
  {
    id: "ORD-003",
    customer: "Ana Cruz",
    phone: "+63 934 567 8901",
    address: "789 Ortigas Center, Pasig City, Metro Manila",
    items: 2,
    status: "pending_pickup",
    priority: "normal",
  },
  {
    id: "ORD-004",
    customer: "Pedro Garcia",
    phone: "+63 945 678 9012",
    address: "321 Quezon Ave, Quezon City, Metro Manila",
    items: 4,
    status: "pending_pickup",
    priority: "low",
  },
  {
    id: "ORD-005",
    customer: "Lisa Tan",
    phone: "+63 956 789 0123",
    address: "654 Greenhills, San Juan City, Metro Manila",
    items: 2,
    status: "pending_pickup",
    priority: "high",
  },
];

const statusConfig = {
  pending_pickup: { label: "Pending Pickup", color: "text-yellow-400", bg: "bg-yellow-400/10" },
  picked_up: { label: "Picked Up", color: "text-blue-400", bg: "bg-blue-400/10" },
  out_for_delivery: { label: "Out for Delivery", color: "text-cyan-400", bg: "bg-cyan-400/10" },
  delivered: { label: "Delivered", color: "text-green-400", bg: "bg-green-400/10" },
};

const priorityConfig = {
  high: { label: "High", color: "text-red-400", bg: "bg-red-400/10" },
  normal: { label: "Normal", color: "text-muted-foreground", bg: "bg-muted/30" },
  low: { label: "Low", color: "text-muted-foreground", bg: "bg-muted/30" },
};

export default function CourierDeliveriesPage() {
  const [selectedDelivery, setSelectedDelivery] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Active Deliveries</h1>
        <p className="text-muted-foreground">
          {deliveries.length} deliveries pending
        </p>
      </div>

      <div className="space-y-4">
        {deliveries.map((delivery, index) => {
          const status = statusConfig[delivery.status as keyof typeof statusConfig];
          const priority = priorityConfig[delivery.priority as keyof typeof priorityConfig];
          const isExpanded = selectedDelivery === delivery.id;

          return (
            <motion.div
              key={delivery.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                onClick={() => setSelectedDelivery(isExpanded ? null : delivery.id)}
                className="w-full p-4 text-left hover:bg-muted/20 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-medium text-foreground">
                        {delivery.customer}
                      </p>
                      <span className="text-xs font-mono text-muted-foreground">
                        {delivery.id}
                      </span>
                      {delivery.priority === "high" && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${priority.bg} ${priority.color}`}>
                          Priority
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {delivery.address}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${status.bg} ${status.color}`}>
                      {status.label}
                    </span>
                    <ChevronRight
                      className={`h-5 w-5 text-muted-foreground transition-transform ${
                        isExpanded ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                </div>
              </button>

              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-border"
                >
                  <div className="p-4 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-foreground">{delivery.phone}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Package className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-foreground">{delivery.items} items</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <span className="text-sm text-foreground">{delivery.address}</span>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <Button variant="outline" className="flex-1">
                        <Phone className="mr-2 h-4 w-4" />
                        Call
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Navigation className="mr-2 h-4 w-4" />
                        Navigate
                      </Button>
                      <Button className="flex-1 bg-primary hover:bg-primary/90">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        {delivery.status === "pending_pickup" ? "Pick Up" : "Deliver"}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { CheckCircle, Package, MapPin, Clock, Star } from "lucide-react";

const completedDeliveries = [
  {
    id: "ORD-100",
    customer: "Carlo Mendoza",
    address: "Alabang, Muntinlupa City",
    completedAt: "2024-12-20T14:30:00",
    rating: 5,
    tip: 50,
  },
  {
    id: "ORD-099",
    customer: "Sarah Lee",
    address: "Eastwood, Quezon City",
    completedAt: "2024-12-20T12:15:00",
    rating: 5,
    tip: 0,
  },
  {
    id: "ORD-098",
    customer: "Mike Tan",
    address: "Rockwell, Makati City",
    completedAt: "2024-12-20T10:45:00",
    rating: 4,
    tip: 100,
  },
  {
    id: "ORD-097",
    customer: "Joy Santos",
    address: "Katipunan, Quezon City",
    completedAt: "2024-12-19T16:20:00",
    rating: 5,
    tip: 30,
  },
  {
    id: "ORD-096",
    customer: "Ben Cruz",
    address: "Bonifacio Global City, Taguig",
    completedAt: "2024-12-19T14:00:00",
    rating: 5,
    tip: 0,
  },
];

export default function CourierCompletedPage() {
  const todayDeliveries = completedDeliveries.filter((d) =>
    d.completedAt.startsWith("2024-12-20")
  );
  const totalTips = completedDeliveries.reduce((sum, d) => sum + d.tip, 0);
  const avgRating = (
    completedDeliveries.reduce((sum, d) => sum + d.rating, 0) /
    completedDeliveries.length
  ).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Completed Deliveries</h1>
        <p className="text-muted-foreground">Your delivery history</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-border bg-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-400/10 p-2.5">
              <CheckCircle className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {todayDeliveries.length}
              </p>
              <p className="text-sm text-muted-foreground">Today</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-border bg-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-yellow-400/10 p-2.5">
              <Star className="h-5 w-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{avgRating}</p>
              <p className="text-sm text-muted-foreground">Avg Rating</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl border border-border bg-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2.5">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                ₱{totalTips}
              </p>
              <p className="text-sm text-muted-foreground">Total Tips</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="border-b border-border p-4">
          <h2 className="text-lg font-semibold text-foreground">History</h2>
        </div>
        <div className="divide-y divide-border">
          {completedDeliveries.map((delivery, index) => (
            <motion.div
              key={delivery.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="flex items-center gap-4 p-4 hover:bg-muted/20 transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-400/10">
                <CheckCircle className="h-5 w-5 text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-foreground">{delivery.customer}</p>
                  <span className="text-xs font-mono text-muted-foreground">
                    {delivery.id}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {delivery.address}
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="flex items-center gap-1 justify-end">
                  {Array.from({ length: delivery.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3 w-3 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end mt-1">
                  <Clock className="h-3 w-3" />
                  {new Date(delivery.completedAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              {delivery.tip > 0 && (
                <div className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  +₱{delivery.tip}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

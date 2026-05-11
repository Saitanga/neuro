"use client";

import { use, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Package,
  Truck,
  CheckCircle,
  MapPin,
  Clock,
  Phone,
  ArrowLeft,
  Box,
  Home,
  Building,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { mockOrders, mockCouriers } from "@/lib/data";

const trackingSteps = [
  { id: "confirmed", label: "Order Confirmed", icon: CheckCircle },
  { id: "processing", label: "Processing", icon: Box },
  { id: "shipped", label: "Shipped", icon: Package },
  { id: "out_for_delivery", label: "Out for Delivery", icon: Truck },
  { id: "delivered", label: "Delivered", icon: Home },
];

export default function TrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [currentStep, setCurrentStep] = useState(3);

  const order = mockOrders.find((o) => o.id === id) || mockOrders[0];
  const courier = mockCouriers.find((c) => c.id === order?.courierId) || mockCouriers[0];

  useEffect(() => {
    const statusMap: Record<string, number> = {
      pending: 0,
      processing: 1,
      shipped: 2,
      out_for_delivery: 3,
      delivered: 4,
    };
    setCurrentStep(statusMap[order?.status] ?? 2);
  }, [order]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/dashboard/orders"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Orders
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-border bg-card p-6 mb-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Track Your Order
                </h1>
                <p className="text-muted-foreground font-mono">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                <p className="text-lg font-semibold text-primary">
                  {order.estimatedDelivery || "Dec 28, 2024"}
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-6 top-0 h-full w-0.5 bg-border sm:left-1/2 sm:-translate-x-1/2" />
              <div className="space-y-8">
                {trackingSteps.map((step, index) => {
                  const isComplete = index <= currentStep;
                  const isCurrent = index === currentStep;
                  const StepIcon = step.icon;

                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative flex items-center gap-4 sm:gap-8"
                    >
                      <div
                        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                          isComplete
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card text-muted-foreground"
                        } ${isCurrent ? "ring-4 ring-primary/30" : ""}`}
                      >
                        <StepIcon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p
                          className={`font-medium ${
                            isComplete ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {step.label}
                        </p>
                        {isCurrent && (
                          <p className="text-sm text-primary">In Progress</p>
                        )}
                        {isComplete && !isCurrent && (
                          <p className="text-sm text-muted-foreground">
                            Completed
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Truck className="h-5 w-5 text-primary" />
                Courier Information
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-cyan-500/20">
                    <span className="text-xl font-bold text-primary">
                      {courier.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{courier.name}</p>
                    <p className="text-sm text-muted-foreground">{courier.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">{courier.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{courier.currentLocation || "Metro Manila"}</span>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <Phone className="mr-2 h-4 w-4" />
                  Contact Courier
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Building className="h-5 w-5 text-primary" />
                Delivery Address
              </h2>
              <div className="space-y-3">
                <p className="font-medium text-foreground">{order.customerName}</p>
                <p className="text-muted-foreground text-sm">
                  {order.shippingAddress?.street || "123 Cyber Street"}
                </p>
                <p className="text-muted-foreground text-sm">
                  {order.shippingAddress?.city || "Makati City"},{" "}
                  {order.shippingAddress?.state || "Metro Manila"}
                </p>
                <p className="text-muted-foreground text-sm">
                  {order.shippingAddress?.zip || "1234"}
                </p>
              </div>
              <div className="mt-4 p-4 rounded-lg bg-muted/30 border border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">Delivery window: 2:00 PM - 6:00 PM</span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 rounded-xl border border-border bg-card p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Order Items
            </h2>
            <div className="space-y-4">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="h-16 w-16 rounded-lg bg-muted/50 flex items-center justify-center">
                    <Package className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Qty: {item.quantity} | Size: {item.size || "M"}
                    </p>
                  </div>
                  <p className="font-medium text-foreground">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

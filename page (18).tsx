"use client";

import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Star, Truck, Calendar, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CourierProfilePage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <p className="text-muted-foreground">Manage your courier profile</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-cyan-500/20 border-4 border-background shadow-lg">
              <span className="text-3xl font-bold text-primary">JD</span>
            </div>
            <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground">Juan Dela Cruz</h2>
            <p className="text-muted-foreground">Courier since January 2023</p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium text-foreground">4.9</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Truck className="h-4 w-4" />
                <span className="text-sm">1,247 deliveries</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                Full Name
              </label>
              <Input defaultValue="Juan Dela Cruz" className="bg-muted/30 border-border" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                Email
              </label>
              <Input defaultValue="juan@nxtvybe.com" className="bg-muted/30 border-border" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                Phone
              </label>
              <Input defaultValue="+63 912 345 6789" className="bg-muted/30 border-border" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                Date of Birth
              </label>
              <Input type="date" defaultValue="1995-05-15" className="bg-muted/30 border-border" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              Address
            </label>
            <Input
              defaultValue="456 Courier Lane, Makati City, Metro Manila"
              className="bg-muted/30 border-border"
            />
          </div>

          <div className="pt-4 flex gap-3">
            <Button variant="outline" className="flex-1">
              Cancel
            </Button>
            <Button className="flex-1 bg-primary hover:bg-primary/90">
              Save Changes
            </Button>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Vehicle Information</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Vehicle Type</label>
            <Input defaultValue="Motorcycle" className="bg-muted/30 border-border" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Plate Number</label>
            <Input defaultValue="ABC 1234" className="bg-muted/30 border-border" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Brand</label>
            <Input defaultValue="Honda" className="bg-muted/30 border-border" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Model</label>
            <Input defaultValue="Click 125i" className="bg-muted/30 border-border" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

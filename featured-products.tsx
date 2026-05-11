'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Package,
  Heart,
  MapPin,
  CreditCard,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockOrders, mockUser, products } from '@/lib/data';
import { cn } from '@/lib/utils';

const stats = [
  { name: 'Total Orders', value: mockOrders.length, icon: Package, color: 'text-neon-cyan' },
  { name: 'Wishlist Items', value: 12, icon: Heart, color: 'text-neon-pink' },
  { name: 'Saved Addresses', value: mockUser.addresses.length, icon: MapPin, color: 'text-neon-green' },
  { name: 'Payment Methods', value: 2, icon: CreditCard, color: 'text-chart-4' },
];

const statusColors = {
  confirmed: 'bg-chart-4/10 text-chart-4',
  preparing: 'bg-neon-cyan/10 text-neon-cyan',
  picked_up: 'bg-neon-pink/10 text-neon-pink',
  in_transit: 'bg-chart-3/10 text-chart-3',
  delivered: 'bg-neon-green/10 text-neon-green',
};

const statusLabels = {
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  picked_up: 'Picked Up',
  in_transit: 'In Transit',
  delivered: 'Delivered',
};

export default function DashboardPage() {
  const recentOrders = mockOrders.slice(0, 3);
  const recommendedProducts = products.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {mockUser.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s what&apos;s happening with your orders.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-xl bg-card border border-border"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">{stat.name}</span>
              <stat.icon className={cn('h-5 w-5', stat.color)} />
            </div>
            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/orders">
              View All
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="space-y-4">
          {recentOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-card border border-border"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {order.items.slice(0, 3).map((item, i) => (
                      <div
                        key={i}
                        className="relative h-12 w-12 rounded-lg overflow-hidden bg-secondary border-2 border-card"
                      >
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="h-12 w-12 rounded-lg bg-secondary border-2 border-card flex items-center justify-center text-xs font-medium text-muted-foreground">
                        +{order.items.length - 3}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{order.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.items.length} items · ${order.total.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      'px-3 py-1 rounded-full text-xs font-medium',
                      statusColors[order.status]
                    )}
                  >
                    {statusLabels[order.status]}
                  </span>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/dashboard/orders/${order.id}`}>Track</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recommended Products */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">
            Recommended For You
          </h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/shop">
              Browse All
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={`/product/${product.id}`}
                className="block group"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-secondary mb-3">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-sm font-medium text-foreground group-hover:text-neon-cyan transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-sm font-semibold text-foreground mt-1">
                  ${product.price.toFixed(2)}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

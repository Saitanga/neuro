'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  MoreVertical,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { adminStats, mockOrders, products } from '@/lib/data';
import { cn } from '@/lib/utils';

const stats = [
  {
    name: 'Total Revenue',
    value: `$${adminStats.totalRevenue.toLocaleString()}`,
    change: adminStats.revenueChange,
    icon: DollarSign,
    color: 'text-neon-cyan',
    bgColor: 'bg-neon-cyan/10',
  },
  {
    name: 'Total Orders',
    value: adminStats.totalOrders.toLocaleString(),
    change: adminStats.ordersChange,
    icon: ShoppingCart,
    color: 'text-neon-pink',
    bgColor: 'bg-neon-pink/10',
  },
  {
    name: 'Total Products',
    value: adminStats.totalProducts.toLocaleString(),
    change: adminStats.productsChange,
    icon: Package,
    color: 'text-neon-green',
    bgColor: 'bg-neon-green/10',
  },
  {
    name: 'Total Customers',
    value: adminStats.totalCustomers.toLocaleString(),
    change: adminStats.customersChange,
    icon: Users,
    color: 'text-chart-4',
    bgColor: 'bg-chart-4/10',
  },
];

const COLORS = ['oklch(0.75 0.2 180)', 'oklch(0.7 0.25 330)', 'oklch(0.75 0.2 145)', 'oklch(0.7 0.2 60)'];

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

export default function AdminDashboardPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here&apos;s an overview of your store.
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
              <div className={cn('h-10 w-10 rounded-lg flex items-center justify-center', stat.bgColor)}>
                <stat.icon className={cn('h-5 w-5', stat.color)} />
              </div>
              <div className={cn(
                'flex items-center gap-1 text-sm font-medium',
                stat.change >= 0 ? 'text-neon-green' : 'text-destructive'
              )}>
                {stat.change >= 0 ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span>{Math.abs(stat.change)}%</span>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.name}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Sales Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 p-6 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Sales Overview</h3>
              <p className="text-sm text-muted-foreground">Monthly revenue performance</p>
            </div>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={adminStats.recentSales}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.75 0.2 180)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="oklch(0.75 0.2 180)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.03 260)" />
                <XAxis dataKey="month" stroke="oklch(0.6 0.02 260)" fontSize={12} />
                <YAxis stroke="oklch(0.6 0.02 260)" fontSize={12} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(0.12 0.02 260)',
                    border: '1px solid oklch(0.25 0.03 260)',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="oklch(0.75 0.2 180)"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorSales)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Orders by Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Orders Status</h3>
              <p className="text-sm text-muted-foreground">Distribution by status</p>
            </div>
          </div>
          <div className="h-48 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={adminStats.ordersByStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  dataKey="count"
                  stroke="none"
                >
                  {adminStats.ordersByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(0.12 0.02 260)',
                    border: '1px solid oklch(0.25 0.03 260)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {adminStats.ordersByStatus.map((status, index) => (
              <div key={status.status} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-muted-foreground">{status.status}</span>
                </div>
                <span className="font-medium text-foreground">{status.count}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-6 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Top Products</h3>
              <p className="text-sm text-muted-foreground">Best selling items</p>
            </div>
            <Button variant="ghost" size="sm">
              View All
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-4">
            {adminStats.topProducts.map((product, index) => {
              const productData = products.find((p) => p.name === product.name) || products[0];
              return (
                <div key={product.name} className="flex items-center gap-4">
                  <span className="text-sm font-medium text-muted-foreground w-4">
                    {index + 1}
                  </span>
                  <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-secondary">
                    <Image
                      src={productData.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {product.sales} sales
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    ${product.revenue.toLocaleString()}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="p-6 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Recent Orders</h3>
              <p className="text-sm text-muted-foreground">Latest transactions</p>
            </div>
            <Button variant="ghost" size="sm">
              View All
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-4">
            {mockOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/30"
              >
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {order.items.slice(0, 2).map((item, i) => (
                      <div
                        key={i}
                        className="relative h-10 w-10 rounded-lg overflow-hidden bg-secondary border-2 border-card"
                      >
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{order.id}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.items.length} items
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">
                    ${order.total.toFixed(2)}
                  </p>
                  <span
                    className={cn(
                      'inline-block px-2 py-0.5 rounded text-xs font-medium',
                      statusColors[order.status]
                    )}
                  >
                    {statusLabels[order.status]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

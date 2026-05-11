'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { useNotificationStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const styles = {
  success: 'border-neon-green/50 bg-neon-green/10',
  error: 'border-destructive/50 bg-destructive/10',
  info: 'border-neon-cyan/50 bg-neon-cyan/10',
  warning: 'border-chart-4/50 bg-chart-4/10',
};

const iconStyles = {
  success: 'text-neon-green',
  error: 'text-destructive',
  info: 'text-neon-cyan',
  warning: 'text-chart-4',
};

export function Notifications() {
  const { notifications, removeNotification } = useNotificationStore();

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm">
      <AnimatePresence>
        {notifications.map((notification) => {
          const Icon = icons[notification.type];
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              className={cn(
                'flex items-start gap-3 p-4 rounded-lg border backdrop-blur-sm',
                styles[notification.type]
              )}
            >
              <Icon className={cn('h-5 w-5 flex-shrink-0 mt-0.5', iconStyles[notification.type])} />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground">
                  {notification.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {notification.message}
                </p>
              </div>
              <button
                onClick={() => removeNotification(notification.id)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

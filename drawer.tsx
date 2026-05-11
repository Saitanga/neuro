'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Newsletter() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus('success');
    setEmail('');
    
    // Reset after 3 seconds
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-pink/5" />
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-8 md:p-12 text-center"
        >
          {/* Icon */}
          <div className="mx-auto w-16 h-16 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center mb-6">
            <Send className="h-7 w-7 text-neon-cyan" />
          </div>

          {/* Content */}
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Join the <span className="text-neon-cyan">Neural Network</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Subscribe to get exclusive early access to new drops, special offers, and insider updates from the NeuroNest universe.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan focus:border-transparent transition-all"
                disabled={status === 'loading' || status === 'success'}
              />
              <Button
                type="submit"
                size="lg"
                className="bg-neon-cyan text-background hover:bg-neon-cyan/90 glow-cyan h-12 px-6"
                disabled={status === 'loading' || status === 'success'}
              >
                {status === 'loading' ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : status === 'success' ? (
                  <>
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Subscribed
                  </>
                ) : (
                  'Subscribe'
                )}
              </Button>
            </div>
          </form>

          {/* Trust Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-neon-green" />
              No spam, ever
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-neon-green" />
              Unsubscribe anytime
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-neon-green" />
              Exclusive deals
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

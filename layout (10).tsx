'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  MapPin,
  CreditCard,
  Truck,
  ShieldCheck,
  CheckCircle,
  Clock,
  Loader2,
} from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CartDrawer } from '@/components/cart/cart-drawer';
import { Notifications } from '@/components/ui/notifications';
import { Button } from '@/components/ui/button';
import { useCartStore, useNotificationStore } from '@/lib/store';
import { couriers, mockUser } from '@/lib/data';
import { cn } from '@/lib/utils';

const steps = ['Shipping', 'Delivery', 'Payment'];

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore();
  const { addNotification } = useNotificationStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState(mockUser.addresses[0].id);
  const [selectedCourier, setSelectedCourier] = useState(couriers[0].id);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const subtotal = getTotal();
  const courier = couriers.find((c) => c.id === selectedCourier);
  const shippingFee = courier?.fee || 0;
  const total = subtotal + shippingFee;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setIsComplete(true);
    clearCart();
    addNotification({
      type: 'success',
      title: 'Order Placed!',
      message: 'Your order has been successfully placed.',
    });
  };

  if (items.length === 0 && !isComplete) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-16 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-6">
              Add some items to your cart before checking out.
            </p>
            <Button asChild>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (isComplete) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-16 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md mx-auto px-4"
          >
            <div className="h-20 w-20 mx-auto rounded-full bg-neon-green/10 border border-neon-green/30 flex items-center justify-center mb-6">
              <CheckCircle className="h-10 w-10 text-neon-green" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground mb-2">
              Thank you for your purchase. Your order has been placed successfully.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Order #ORD-2024-{Math.random().toString(36).substring(7).toUpperCase()}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/dashboard/orders">Track Order</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/shop">Continue Shopping</Link>
              </Button>
            </div>
          </motion.div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Link */}
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Shopping
          </Link>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-12">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center">
                <button
                  onClick={() => index < currentStep && setCurrentStep(index)}
                  disabled={index > currentStep}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-full transition-all',
                    index === currentStep
                      ? 'bg-neon-cyan text-background'
                      : index < currentStep
                      ? 'bg-neon-cyan/20 text-neon-cyan'
                      : 'bg-secondary text-muted-foreground'
                  )}
                >
                  {index < currentStep ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <span className="h-5 w-5 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                  )}
                  <span className="hidden sm:inline text-sm font-medium">{step}</span>
                </button>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'w-12 sm:w-24 h-0.5 mx-2',
                      index < currentStep ? 'bg-neon-cyan' : 'bg-border'
                    )}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence mode="wait">
                {/* Step 1: Shipping */}
                {currentStep === 0 && (
                  <motion.div
                    key="shipping"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-10 w-10 rounded-full bg-neon-cyan/10 flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-neon-cyan" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-foreground">
                          Shipping Address
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          Select or add a delivery address
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {mockUser.addresses.map((address) => (
                        <button
                          key={address.id}
                          onClick={() => setSelectedAddress(address.id)}
                          className={cn(
                            'w-full p-4 rounded-xl border text-left transition-all',
                            selectedAddress === address.id
                              ? 'border-neon-cyan bg-neon-cyan/5'
                              : 'border-border bg-card hover:border-muted-foreground'
                          )}
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-foreground">
                                  {address.label}
                                </span>
                                {address.isDefault && (
                                  <span className="px-2 py-0.5 text-xs bg-neon-cyan/10 text-neon-cyan rounded">
                                    Default
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {address.street}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {address.city}, {address.state} {address.zipCode}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {address.country}
                              </p>
                            </div>
                            <div
                              className={cn(
                                'h-5 w-5 rounded-full border-2 flex items-center justify-center',
                                selectedAddress === address.id
                                  ? 'border-neon-cyan bg-neon-cyan'
                                  : 'border-muted-foreground'
                              )}
                            >
                              {selectedAddress === address.id && (
                                <CheckCircle className="h-3 w-3 text-background" />
                              )}
                            </div>
                          </div>
                        </button>
                      ))}

                      <button className="w-full p-4 rounded-xl border border-dashed border-border hover:border-neon-cyan/50 hover:bg-neon-cyan/5 transition-all text-center">
                        <span className="text-sm text-muted-foreground">
                          + Add New Address
                        </span>
                      </button>
                    </div>

                    <Button
                      className="w-full bg-neon-cyan text-background hover:bg-neon-cyan/90"
                      size="lg"
                      onClick={() => setCurrentStep(1)}
                    >
                      Continue to Delivery
                    </Button>
                  </motion.div>
                )}

                {/* Step 2: Delivery */}
                {currentStep === 1 && (
                  <motion.div
                    key="delivery"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-10 w-10 rounded-full bg-neon-cyan/10 flex items-center justify-center">
                        <Truck className="h-5 w-5 text-neon-cyan" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-foreground">
                          Delivery Method
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          Choose your preferred courier
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {couriers.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setSelectedCourier(c.id)}
                          className={cn(
                            'w-full p-4 rounded-xl border text-left transition-all',
                            selectedCourier === c.id
                              ? 'border-neon-cyan bg-neon-cyan/5'
                              : 'border-border bg-card hover:border-muted-foreground'
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center">
                                <Truck className="h-6 w-6 text-foreground" />
                              </div>
                              <div>
                                <p className="font-medium text-foreground">{c.name}</p>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Clock className="h-3 w-3" />
                                  <span>{c.estimatedDays}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-foreground">
                                ${c.fee.toFixed(2)}
                              </p>
                              <div
                                className={cn(
                                  'h-5 w-5 rounded-full border-2 flex items-center justify-center mt-2 ml-auto',
                                  selectedCourier === c.id
                                    ? 'border-neon-cyan bg-neon-cyan'
                                    : 'border-muted-foreground'
                                )}
                              >
                                {selectedCourier === c.id && (
                                  <CheckCircle className="h-3 w-3 text-background" />
                                )}
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setCurrentStep(0)}
                      >
                        Back
                      </Button>
                      <Button
                        className="flex-1 bg-neon-cyan text-background hover:bg-neon-cyan/90"
                        size="lg"
                        onClick={() => setCurrentStep(2)}
                      >
                        Continue to Payment
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Payment */}
                {currentStep === 2 && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-10 w-10 rounded-full bg-neon-cyan/10 flex items-center justify-center">
                        <CreditCard className="h-5 w-5 text-neon-cyan" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-foreground">
                          Payment Details
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          Enter your payment information
                        </p>
                      </div>
                    </div>

                    <div className="p-6 rounded-xl bg-card border border-border space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Card Number
                        </label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full h-12 px-4 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan focus:border-transparent"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full h-12 px-4 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            CVC
                          </label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full h-12 px-4 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan focus:border-transparent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          placeholder="John Doe"
                          className="w-full h-12 px-4 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ShieldCheck className="h-4 w-4 text-neon-green" />
                      <span>Your payment information is secure and encrypted</span>
                    </div>

                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setCurrentStep(1)}
                      >
                        Back
                      </Button>
                      <Button
                        className="flex-1 bg-neon-cyan text-background hover:bg-neon-cyan/90 glow-cyan"
                        size="lg"
                        onClick={handlePlaceOrder}
                        disabled={isProcessing}
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          `Place Order - $${total.toFixed(2)}`
                        )}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 p-6 rounded-xl bg-card border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Order Summary
                </h3>

                {/* Items */}
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      className="flex gap-4"
                    >
                      <div className="relative h-16 w-14 flex-shrink-0 rounded-lg overflow-hidden bg-secondary">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                        <span className="absolute -top-1 -right-1 h-5 w-5 bg-neon-cyan text-xs text-background rounded-full flex items-center justify-center font-bold">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.size} / {item.color}
                        </p>
                        <p className="text-sm font-semibold text-foreground mt-1">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground">${shippingFee.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Taxes</span>
                    <span className="text-muted-foreground">Calculated at checkout</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-xl font-bold text-neon-cyan">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code"
                      className="flex-1 h-10 px-3 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-neon-cyan"
                    />
                    <Button variant="outline" size="sm">
                      Apply
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <Notifications />
    </>
  );
}

'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Heart,
  Share2,
  Star,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  Shield,
  RefreshCcw,
  Check,
} from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CartDrawer } from '@/components/cart/cart-drawer';
import { Notifications } from '@/components/ui/notifications';
import { ProductCard } from '@/components/product/product-card';
import { Button } from '@/components/ui/button';
import { products, mockReviews } from '@/lib/data';
import { useCartStore, useNotificationStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');

  const { addItem, openCart } = useCartStore();
  const { addNotification } = useNotificationStore();

  if (!product) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-16 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
            <Button asChild>
              <Link href="/shop">Back to Shop</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!selectedSize) {
      addNotification({
        type: 'warning',
        title: 'Select a Size',
        message: 'Please select a size before adding to cart.',
      });
      return;
    }
    if (!selectedColor) {
      addNotification({
        type: 'warning',
        title: 'Select a Color',
        message: 'Please select a color before adding to cart.',
      });
      return;
    }

    addItem(product, selectedSize, selectedColor, quantity);
    addNotification({
      type: 'success',
      title: 'Added to Cart',
      message: `${product.name} has been added to your cart.`,
    });
    openCart();
  };

  return (
    <>
      <Header />
      <main className="min-h-screen pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-8">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/shop" className="text-muted-foreground hover:text-foreground transition-colors">
              Shop
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          {/* Product Section */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <motion.div
                className="relative aspect-square rounded-xl overflow-hidden bg-secondary cursor-zoom-in"
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={product.images[selectedImage]}
                      alt={product.name}
                      fill
                      className={cn(
                        'object-cover transition-transform duration-300',
                        isZoomed && 'scale-150'
                      )}
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="px-3 py-1 text-sm font-semibold bg-neon-cyan text-background rounded">
                      NEW
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="px-3 py-1 text-sm font-semibold bg-neon-pink text-background rounded">
                      -{discount}%
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsFavorite(!isFavorite);
                    }}
                    className="h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <Heart
                      className={cn(
                        'h-5 w-5',
                        isFavorite ? 'fill-neon-pink text-neon-pink' : 'text-foreground'
                      )}
                    />
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <Share2 className="h-5 w-5 text-foreground" />
                  </button>
                </div>
              </motion.div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      'relative aspect-square rounded-lg overflow-hidden bg-secondary transition-all',
                      selectedImage === index
                        ? 'ring-2 ring-neon-cyan'
                        : 'opacity-60 hover:opacity-100'
                    )}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="space-y-6">
              {/* Category & Rating */}
              <div className="flex items-center gap-4">
                <span className="text-sm text-neon-cyan uppercase tracking-wider font-medium">
                  {product.category}
                </span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'h-4 w-4',
                        i < Math.floor(product.rating)
                          ? 'fill-neon-cyan text-neon-cyan'
                          : 'text-muted-foreground'
                      )}
                    />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-foreground">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    <span className="px-2 py-1 text-sm font-semibold bg-neon-pink/10 text-neon-pink rounded">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Color Selection */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">
                  Color: {selectedColor || 'Select'}
                </h3>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        'px-4 py-2 rounded-lg text-sm transition-all',
                        selectedColor === color
                          ? 'bg-neon-cyan text-background'
                          : 'bg-secondary text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-foreground">
                    Size: {selectedSize || 'Select'}
                  </h3>
                  <button className="text-sm text-neon-cyan hover:underline">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'h-12 min-w-[3rem] px-4 rounded-lg text-sm font-medium transition-all',
                        selectedSize === size
                          ? 'bg-neon-cyan text-background'
                          : 'bg-secondary text-muted-foreground hover:text-foreground hover:border-foreground'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Quantity</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="h-12 w-12 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="h-12 w-12 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.stock} items in stock
                  </span>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 bg-neon-cyan text-background hover:bg-neon-cyan/90 glow-cyan"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button size="lg" variant="outline">
                  Buy Now
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="text-center">
                  <div className="h-12 w-12 mx-auto rounded-full bg-secondary flex items-center justify-center mb-2">
                    <Truck className="h-5 w-5 text-neon-cyan" />
                  </div>
                  <p className="text-xs text-muted-foreground">Free Shipping</p>
                </div>
                <div className="text-center">
                  <div className="h-12 w-12 mx-auto rounded-full bg-secondary flex items-center justify-center mb-2">
                    <Shield className="h-5 w-5 text-neon-cyan" />
                  </div>
                  <p className="text-xs text-muted-foreground">Secure Payment</p>
                </div>
                <div className="text-center">
                  <div className="h-12 w-12 mx-auto rounded-full bg-secondary flex items-center justify-center mb-2">
                    <RefreshCcw className="h-5 w-5 text-neon-cyan" />
                  </div>
                  <p className="text-xs text-muted-foreground">30-Day Returns</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-16">
            <div className="flex gap-8 border-b border-border">
              <button
                onClick={() => setActiveTab('description')}
                className={cn(
                  'pb-4 text-sm font-medium transition-colors relative',
                  activeTab === 'description'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Description
                {activeTab === 'description' && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-neon-cyan"
                  />
                )}
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={cn(
                  'pb-4 text-sm font-medium transition-colors relative',
                  activeTab === 'reviews'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Reviews ({product.reviewCount})
                {activeTab === 'reviews' && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-neon-cyan"
                  />
                )}
              </button>
            </div>

            <div className="py-8">
              {activeTab === 'description' ? (
                <div className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                  <h3 className="text-foreground mt-6 mb-4">Features</h3>
                  <ul className="space-y-2">
                    {product.tags.map((tag) => (
                      <li key={tag} className="flex items-center gap-2 text-muted-foreground">
                        <Check className="h-4 w-4 text-neon-cyan" />
                        <span className="capitalize">{tag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="space-y-6">
                  {mockReviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-6 rounded-xl bg-secondary/30 border border-border"
                    >
                      <div className="flex items-start gap-4">
                        <div className="relative h-12 w-12 rounded-full overflow-hidden bg-secondary">
                          <Image
                            src={review.userAvatar}
                            alt={review.userName}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-foreground">
                              {review.userName}
                            </h4>
                            <span className="text-xs text-muted-foreground">
                              {review.date}
                            </span>
                          </div>
                          <div className="flex gap-1 mt-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={cn(
                                  'h-3 w-3',
                                  i < review.rating
                                    ? 'fill-neon-cyan text-neon-cyan'
                                    : 'text-muted-foreground'
                                )}
                              />
                            ))}
                          </div>
                          <p className="mt-3 text-sm text-muted-foreground">
                            {review.comment}
                          </p>
                          {review.images && (
                            <div className="flex gap-2 mt-4">
                              {review.images.map((img, i) => (
                                <div
                                  key={i}
                                  className="relative h-20 w-20 rounded-lg overflow-hidden"
                                >
                                  <Image
                                    src={img}
                                    alt="Review image"
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-foreground mb-8">
                You May Also Like
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <Notifications />
    </>
  );
}

'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Product } from '@/lib/data';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentImageIndex(0);
      }}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-secondary">
        <Link href={`/product/${product.id}`}>
          <Image
            src={product.images[currentImageIndex]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-2 py-1 text-xs font-semibold bg-neon-cyan text-background rounded">
              NEW
            </span>
          )}
          {discount > 0 && (
            <span className="px-2 py-1 text-xs font-semibold bg-neon-pink text-background rounded">
              -{discount}%
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 h-9 w-9 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
        >
          <Heart
            className={cn(
              'h-4 w-4 transition-colors',
              isFavorite ? 'fill-neon-pink text-neon-pink' : 'text-foreground'
            )}
          />
        </button>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          className="absolute bottom-3 left-3 right-3 flex gap-2"
        >
          <Button
            size="sm"
            className="flex-1 bg-background/90 backdrop-blur-sm text-foreground hover:bg-background"
            asChild
          >
            <Link href={`/product/${product.id}`}>
              <Eye className="h-4 w-4 mr-2" />
              Quick View
            </Link>
          </Button>
          <Button
            size="sm"
            className="bg-neon-cyan text-background hover:bg-neon-cyan/90"
            asChild
          >
            <Link href={`/product/${product.id}`}>
              <ShoppingBag className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        {/* Image Dots */}
        {product.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {product.images.map((_, idx) => (
              <button
                key={idx}
                onMouseEnter={() => setCurrentImageIndex(idx)}
                className={cn(
                  'h-1.5 w-1.5 rounded-full transition-all',
                  idx === currentImageIndex ? 'bg-neon-cyan w-4' : 'bg-foreground/50'
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="mt-4 space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            {product.category}
          </span>
          <span className="text-muted-foreground">·</span>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-neon-cyan text-neon-cyan" />
            <span className="text-xs text-muted-foreground">
              {product.rating} ({product.reviewCount})
            </span>
          </div>
        </div>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-medium text-foreground group-hover:text-neon-cyan transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        {/* Size Options Preview */}
        <div className="flex gap-1 pt-1">
          {product.sizes.slice(0, 5).map((size) => (
            <span
              key={size}
              className="text-xs px-1.5 py-0.5 border border-border rounded text-muted-foreground"
            >
              {size}
            </span>
          ))}
          {product.sizes.length > 5 && (
            <span className="text-xs px-1.5 py-0.5 text-muted-foreground">
              +{product.sizes.length - 5}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

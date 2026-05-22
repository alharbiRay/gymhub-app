'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'

// ── Types ─────────────────────────────────────────────────────────────────────
type Category = 'all' | 'clothing' | 'belts' | 'gloves' | 'bags' | 'equipment'

interface Product {
  id: number
  name: string
  category: Exclude<Category, 'all'>
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  badge?: string
  emoji: string
  gradient: string
  description: string
  sizes?: string[]
  inStock: boolean
}

interface CartItem {
  product: Product
  qty: number
  size?: string
}

// ── Product data ───────────────────────────────────────────────────────────────
const PRODUCTS: Product[] = [
  // Clothing
  {
    id: 1, name: 'Pro Flex Training Shorts', category: 'clothing',
    price: 49.99, originalPrice: 69.99, rating: 4.8, reviews: 312,
    badge: 'Sale', emoji: '🩳',
    gradient: 'from-orange-900/40 to-orange-800/20',
    description: '4-way stretch fabric with moisture-wicking technology for peak performance.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'], inStock: true,
  },
  {
    id: 2, name: 'Muscle Fit Tank Top', category: 'clothing',
    price: 34.99, rating: 4.7, reviews: 528,
    badge: 'Best Seller', emoji: '👕',
    gradient: 'from-blue-900/40 to-blue-800/20',
    description: 'Lightweight, breathable tank with a slim athletic cut. Ideal for lifting sessions.',
    sizes: ['S', 'M', 'L', 'XL'], inStock: true,
  },
  {
    id: 3, name: 'Heavy Duty Zip Hoodie', category: 'clothing',
    price: 89.99, originalPrice: 110.00, rating: 4.9, reviews: 198,
    badge: 'New', emoji: '🧥',
    gradient: 'from-gray-800/60 to-gray-700/30',
    description: 'Heavyweight fleece hoodie with kangaroo pocket and reinforced seams.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'], inStock: true,
  },
  {
    id: 4, name: 'Compression Leggings', category: 'clothing',
    price: 64.99, rating: 4.6, reviews: 441,
    emoji: '🩱',
    gradient: 'from-purple-900/40 to-purple-800/20',
    description: 'High-waist compression fit with anti-chafe seams and phone pocket.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], inStock: true,
  },
  // Belts
  {
    id: 5, name: 'Olympic Powerlifting Belt', category: 'belts',
    price: 129.99, originalPrice: 159.99, rating: 4.9, reviews: 874,
    badge: 'Top Rated', emoji: '🏋️',
    gradient: 'from-amber-900/40 to-amber-800/20',
    description: '10mm genuine leather belt with single-prong buckle. IPF approved.',
    inStock: true,
  },
  {
    id: 6, name: 'Neoprene Dip Belt', category: 'belts',
    price: 54.99, rating: 4.7, reviews: 263,
    emoji: '⚙️',
    gradient: 'from-slate-800/60 to-slate-700/30',
    description: 'Heavy-duty chain and neoprene padding for weighted dips and pull-ups.',
    inStock: true,
  },
  {
    id: 7, name: 'Velcro Weight Belt 4"', category: 'belts',
    price: 39.99, rating: 4.5, reviews: 192,
    badge: 'Sale', emoji: '🔧',
    gradient: 'from-red-900/40 to-red-800/20',
    description: 'Nylon velcro belt for everyday lifting. Lightweight and easy to adjust.',
    sizes: ['S/M', 'L/XL'], inStock: true,
  },
  // Gloves
  {
    id: 8, name: 'Pro Grip Training Gloves', category: 'gloves',
    price: 29.99, rating: 4.6, reviews: 617,
    badge: 'Best Seller', emoji: '🧤',
    gradient: 'from-orange-900/40 to-red-900/20',
    description: 'Full palm padding with wrist wrap support. Machine washable.',
    sizes: ['S', 'M', 'L', 'XL'], inStock: true,
  },
  {
    id: 9, name: 'Lifting Chalk Block 2lb', category: 'gloves',
    price: 12.99, rating: 4.8, reviews: 1024,
    badge: 'Popular', emoji: '🪨',
    gradient: 'from-gray-700/50 to-gray-600/20',
    description: 'Pure magnesium carbonate chalk for maximum grip on any bar.',
    inStock: true,
  },
  {
    id: 10, name: 'Wrist Wraps 18"', category: 'gloves',
    price: 19.99, originalPrice: 26.99, rating: 4.7, reviews: 389,
    emoji: '🤝',
    gradient: 'from-teal-900/40 to-teal-800/20',
    description: 'Semi-rigid 18" wraps with thumb loop for press movements.',
    inStock: true,
  },
  // Bags
  {
    id: 11, name: 'Elite Duffel Bag 40L', category: 'bags',
    price: 79.99, originalPrice: 99.99, rating: 4.8, reviews: 456,
    badge: 'Sale', emoji: '👜',
    gradient: 'from-indigo-900/40 to-indigo-800/20',
    description: '40L main compartment, wet/dry pocket, and shoe tunnel. Fits everything.',
    inStock: true,
  },
  {
    id: 12, name: 'Tactical Gym Backpack', category: 'bags',
    price: 64.99, rating: 4.7, reviews: 283,
    badge: 'New', emoji: '🎒',
    gradient: 'from-green-900/40 to-green-800/20',
    description: 'Laptop sleeve, hidden pockets, and water bottle cage. Commuter-ready.',
    inStock: true,
  },
  {
    id: 13, name: 'Mini Sling Pack', category: 'bags',
    price: 34.99, rating: 4.4, reviews: 147,
    emoji: '👝',
    gradient: 'from-pink-900/40 to-pink-800/20',
    description: 'Compact crossbody bag for essentials. Reflective trim for night training.',
    inStock: false,
  },
  // Equipment
  {
    id: 14, name: 'Resistance Band Set (5 bands)', category: 'equipment',
    price: 44.99, originalPrice: 59.99, rating: 4.8, reviews: 2104,
    badge: 'Best Seller', emoji: '🏋️‍♂️',
    gradient: 'from-yellow-900/40 to-yellow-800/20',
    description: '5 resistance levels from 10–150 lbs. Anti-snap latex with fabric sleeves.',
    inStock: true,
  },
  {
    id: 15, name: 'High-Density Foam Roller', category: 'equipment',
    price: 34.99, rating: 4.7, reviews: 893,
    emoji: '🔵',
    gradient: 'from-cyan-900/40 to-cyan-800/20',
    description: '36" extra-firm roller with EVA surface for deep muscle release.',
    inStock: true,
  },
  {
    id: 16, name: 'Speed Jump Rope', category: 'equipment',
    price: 24.99, rating: 4.6, reviews: 512,
    badge: 'New', emoji: '🪢',
    gradient: 'from-lime-900/40 to-lime-800/20',
    description: 'Adjustable steel cable with ball-bearing handles. 3m/s rotation speed.',
    inStock: true,
  },
  {
    id: 17, name: 'Adjustable Kettlebell 12–32kg', category: 'equipment',
    price: 189.99, originalPrice: 229.99, rating: 4.9, reviews: 317,
    badge: 'Sale', emoji: '⚫',
    gradient: 'from-zinc-800/60 to-zinc-700/30',
    description: 'Single kettlebell replaces 6 weights. Cast iron with rubber base.',
    inStock: true,
  },
  {
    id: 18, name: 'Ab Wheel Pro', category: 'equipment',
    price: 19.99, rating: 4.5, reviews: 748,
    emoji: '⭕',
    gradient: 'from-orange-900/30 to-red-900/20',
    description: 'Double wheel design for stability. Thick foam handles, non-slip mat included.',
    inStock: true,
  },
]

const CATEGORIES: { id: Category; label: string; emoji: string }[] = [
  { id: 'all',       label: 'All Products', emoji: '🛍️' },
  { id: 'clothing',  label: 'Clothing',     emoji: '👕' },
  { id: 'belts',     label: 'Belts',        emoji: '🏋️' },
  { id: 'gloves',    label: 'Gloves',       emoji: '🧤' },
  { id: 'bags',      label: 'Bags',         emoji: '👜' },
  { id: 'equipment', label: 'Equipment',    emoji: '💪' },
]

const SORT_OPTIONS = [
  { value: 'featured',   label: 'Featured'      },
  { value: 'price-asc',  label: 'Price: Low–High'},
  { value: 'price-desc', label: 'Price: High–Low'},
  { value: 'rating',     label: 'Top Rated'     },
  { value: 'reviews',    label: 'Most Reviewed' },
]

// ── Star rating ────────────────────────────────────────────────────────────────
function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => {
        const filled = rating >= s
        const half   = !filled && rating >= s - 0.5
        return (
          <svg key={s} className="w-3.5 h-3.5" viewBox="0 0 20 20">
            {half ? (
              <>
                <defs>
                  <linearGradient id={`hg${s}`}>
                    <stop offset="50%" stopColor="#f97316" />
                    <stop offset="50%" stopColor="#374151" />
                  </linearGradient>
                </defs>
                <path
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  fill={`url(#hg${s})`}
                />
              </>
            ) : (
              <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                fill={filled ? '#f97316' : '#374151'}
              />
            )}
          </svg>
        )
      })}
    </div>
  )
}

// ── Product card ───────────────────────────────────────────────────────────────
function ProductCard({
  product,
  onAdd,
}: {
  product: Product
  onAdd: (product: Product, size?: string) => void
}) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes?.[0] ?? '')
  const [added, setAdded] = useState(false)

  function handleAdd() {
    if (!product.inStock) return
    onAdd(product, selectedSize || undefined)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="group relative flex flex-col rounded-2xl border border-white/[0.06] bg-gradient-to-br from-[#0c0c18] to-[#10101e] overflow-hidden hover:border-orange-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10">
      {/* Product image area */}
      <div className={`relative h-52 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
        <span className="text-7xl select-none group-hover:scale-110 transition-transform duration-500">
          {product.emoji}
        </span>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
              product.badge === 'Sale'        ? 'bg-red-500/90 text-white' :
              product.badge === 'Best Seller' ? 'bg-orange-500/90 text-white' :
              product.badge === 'New'         ? 'bg-blue-500/90 text-white' :
              product.badge === 'Top Rated'   ? 'bg-amber-500/90 text-white' :
              'bg-purple-500/90 text-white'
            }`}>
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/90 text-white">
              -{discount}%
            </span>
          )}
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-sm font-bold text-gray-400 tracking-widest uppercase">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">
            {product.category}
          </p>
          <h3 className="text-white font-semibold text-sm leading-snug line-clamp-2">
            {product.name}
          </h3>
          <p className="text-gray-500 text-xs mt-1.5 line-clamp-2">{product.description}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className="text-orange-400 text-xs font-semibold">{product.rating}</span>
          <span className="text-gray-600 text-xs">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Size selector */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {product.sizes.map((sz) => (
              <button
                key={sz}
                onClick={() => setSelectedSize(sz)}
                className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all duration-150 ${
                  selectedSize === sz
                    ? 'border-orange-500 bg-orange-500/15 text-orange-400'
                    : 'border-white/10 text-gray-500 hover:border-white/20 hover:text-gray-300'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        )}

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-1">
          <div className="flex items-end gap-2">
            <span className="text-white font-black text-lg">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-gray-600 text-sm line-through mb-0.5">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-xl transition-all duration-200 ${
              !product.inStock
                ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                : added
                ? 'bg-emerald-500 text-white scale-95'
                : 'btn-primary text-white hover:scale-105 active:scale-95'
            }`}
          >
            {added ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Added
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Cart sidebar ───────────────────────────────────────────────────────────────
function CartSidebar({
  items,
  onClose,
  onUpdateQty,
  onRemove,
}: {
  items: CartItem[]
  onClose: () => void
  onUpdateQty: (id: number, size: string | undefined, delta: number) => void
  onRemove: (id: number, size: string | undefined) => void
}) {
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0)
  const shipping = subtotal > 75 ? 0 : 9.99
  const total    = subtotal + shipping

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md z-50 flex flex-col bg-[#0c0c18] border-l border-white/[0.06] shadow-2xl shadow-black/50">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h2 className="text-white font-bold text-lg">Your Cart</h2>
            {items.length > 0 && (
              <span className="bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {items.reduce((s, i) => s + i.qty, 0)}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 no-scrollbar">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center text-4xl">
                🛒
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Your cart is empty</p>
                <p className="text-gray-500 text-sm">Add some products to get started.</p>
              </div>
              <button
                onClick={onClose}
                className="btn-primary text-white text-sm font-bold px-6 py-2.5 rounded-xl"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size ?? ''}`}
                  className="flex gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  {/* Thumbnail */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.product.gradient} flex items-center justify-center text-3xl shrink-0`}>
                    {item.product.emoji}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-semibold leading-snug truncate">{item.product.name}</p>
                    {item.size && (
                      <p className="text-gray-500 text-xs mt-0.5">Size: {item.size}</p>
                    )}
                    <p className="text-orange-400 font-bold text-sm mt-1">
                      ${(item.product.price * item.qty).toFixed(2)}
                    </p>

                    {/* Qty controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                        className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 flex items-center justify-center transition-all text-sm font-bold"
                      >
                        −
                      </button>
                      <span className="text-white text-sm font-semibold w-4 text-center">{item.qty}</span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                        className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 flex items-center justify-center transition-all text-sm font-bold"
                      >
                        +
                      </button>
                      <button
                        onClick={() => onRemove(item.product.id, item.size)}
                        className="ml-auto text-gray-600 hover:text-red-400 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-white/[0.06] space-y-3">
            {/* Shipping notice */}
            {shipping > 0 ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
                <svg className="w-4 h-4 text-orange-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-orange-300 text-xs">
                  Add ${(75 - subtotal).toFixed(2)} more for <span className="font-bold">free shipping</span>
                </p>
              </div>
            ) : (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-emerald-300 text-xs font-bold">You qualify for free shipping!</p>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-emerald-400 font-semibold' : 'text-white'}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/[0.06] pt-2 font-bold">
                <span className="text-white">Total</span>
                <span className="text-orange-400 text-base">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout button */}
            <button className="w-full btn-primary text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function StoreClient() {
  const [category, setCategory] = useState<Category>('all')
  const [sort, setSort]         = useState('featured')
  const [cart, setCart]         = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [search, setSearch]     = useState('')

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  function addToCart(product: Product, size?: string) {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.size === size
      )
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, qty: i.qty + 1 }
            : i
        )
      }
      return [...prev, { product, qty: 1, size }]
    })
  }

  function updateQty(id: number, size: string | undefined, delta: number) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === id && i.size === size
            ? { ...i, qty: i.qty + delta }
            : i
        )
        .filter((i) => i.qty > 0)
    )
  }

  function removeItem(id: number, size: string | undefined) {
    setCart((prev) => prev.filter((i) => !(i.product.id === id && i.size === size)))
  }

  const filtered = useMemo(() => {
    let list = PRODUCTS

    if (category !== 'all') list = list.filter((p) => p.category === category)

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.includes(q)
      )
    }

    switch (sort) {
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price)
      case 'rating':     return [...list].sort((a, b) => b.rating - a.rating)
      case 'reviews':    return [...list].sort((a, b) => b.reviews - a.reviews)
      default:           return list
    }
  }, [category, sort, search])

  return (
    <div className="pt-24 pb-20">
      {/* ── Hero banner ── */}
      <div className="relative overflow-hidden border-b border-white/[0.06] mb-10">
        <div className="absolute inset-0 hero-bg opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 pulse-dot" />
                <span className="text-orange-400 text-xs font-semibold tracking-wider uppercase">Premium Gear</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-black text-white mb-3">
                GymHub <span className="gradient-text">Store</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-xl">
                Top-rated gear hand-picked by athletes. Free shipping over $75.
              </p>
            </div>

            {/* Cart button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative self-start lg:self-auto flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/40 text-white font-semibold px-6 py-3.5 rounded-2xl transition-all duration-200 group"
            >
              <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              View Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Filters row ── */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl text-white text-sm placeholder-gray-600 pl-9 pr-4 py-2.5 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.06] transition-all"
            />
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-white/[0.04] border border-white/[0.08] rounded-xl text-white text-sm px-4 py-2.5 focus:outline-none focus:border-orange-500/50 transition-all appearance-none cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value} className="bg-[#0c0c18]">
                {o.label}
              </option>
            ))}
          </select>

          <span className="sm:ml-auto text-gray-500 text-sm self-center">
            {filtered.length} product{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* ── Category tabs ── */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                category === cat.id
                  ? 'bg-orange-500 border-orange-500 text-white'
                  : 'bg-white/[0.03] border-white/[0.06] text-gray-400 hover:border-white/20 hover:text-white'
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── Product grid ── */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="text-5xl">🔍</div>
            <p className="text-white font-semibold">No products found</p>
            <p className="text-gray-500 text-sm">Try a different category or search term.</p>
            <button
              onClick={() => { setSearch(''); setCategory('all') }}
              className="btn-primary text-white text-sm font-bold px-6 py-2.5 rounded-xl"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>
        )}

        {/* ── Trust badges ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 pt-10 border-t border-white/[0.06]">
          {[
            { emoji: '🚚', title: 'Free Shipping', sub: 'On orders over $75' },
            { emoji: '🔄', title: 'Easy Returns',  sub: '30-day hassle-free' },
            { emoji: '🔒', title: 'Secure Payment', sub: '256-bit SSL encryption' },
            { emoji: '⭐', title: '50,000+ Happy Customers', sub: 'Trusted by athletes worldwide' },
          ].map((b) => (
            <div
              key={b.title}
              className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]"
            >
              <span className="text-2xl">{b.emoji}</span>
              <div>
                <p className="text-white text-sm font-semibold">{b.title}</p>
                <p className="text-gray-500 text-xs">{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart sidebar */}
      {cartOpen && (
        <CartSidebar
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeItem}
        />
      )}

      {/* Floating cart button (mobile, when cart has items) */}
      {cartCount > 0 && !cartOpen && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 right-6 lg:hidden btn-primary text-white font-bold px-5 py-3.5 rounded-2xl shadow-xl shadow-orange-500/30 flex items-center gap-2.5 z-30"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          Cart
          <span className="bg-white/20 text-white text-xs font-black px-2 py-0.5 rounded-lg">
            {cartCount}
          </span>
        </button>
      )}
    </div>
  )
}

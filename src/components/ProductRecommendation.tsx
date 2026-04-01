import { Link } from '@tanstack/react-router'
import type { Product } from '@/data/products'

interface ProductRecommendationProps {
  product: Product
}

export function ProductRecommendation({ product }: ProductRecommendationProps) {
  return (
    <div className="rounded-xl border bg-white shadow-sm overflow-hidden mt-2">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2">
        <p className="text-xs font-semibold text-blue-100 uppercase tracking-wide">
          Recommended for you
        </p>
      </div>
      <div className="p-4">
        <div className="flex items-start gap-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-16 h-16 rounded-lg object-cover flex-shrink-0 border"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-gray-900 text-sm">
                {product.name}
              </h3>
              <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-100">
                {product.category}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
              {product.shortDescription}
            </p>
            <p className="text-sm font-bold text-gray-900 mt-1">
              ${product.price.toLocaleString()}
              <span className="text-xs font-normal text-gray-400">/yr</span>
            </p>
          </div>
        </div>
        <ul className="mt-3 space-y-1">
          {product.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-center gap-1.5 text-xs text-gray-600">
              <svg
                className="w-3.5 h-3.5 text-green-500 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
        <Link
          to="/products/$productId"
          params={{ productId: product.id.toString() }}
          className="mt-3 w-full flex items-center justify-center gap-1 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg transition-colors"
        >
          View Product
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  )
}

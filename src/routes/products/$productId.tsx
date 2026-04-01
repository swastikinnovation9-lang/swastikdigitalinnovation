import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-8 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to all products
      </Link>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Image */}
        <div className="w-full lg:w-[55%]">
          <div className="rounded-2xl overflow-hidden border shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="w-full object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="w-full lg:w-[45%]">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mt-1 mb-3">
            {product.name}
          </h1>
          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          <div className="border rounded-xl p-5 mb-6">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Key Features</h2>
            <ul className="space-y-2.5">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <svg
                    className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5"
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
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-gray-900">
                ${product.price.toLocaleString()}
              </span>
              <span className="text-gray-400 ml-1">/year</span>
            </div>
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors">
              Get started
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

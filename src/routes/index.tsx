import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
            Enterprise Software
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Software built for<br />
            <span className="text-blue-600">teams that mean business</span>
          </h1>
          <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
            TechSuite delivers enterprise-grade tools for sync, analytics, and secure
            communication. Ask our AI advisor to find the right fit for your team.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#products"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
            >
              Explore products
            </a>
            <a
              href="#"
              className="px-6 py-3 border hover:bg-gray-50 text-gray-700 font-semibold rounded-xl transition-colors"
            >
              Book a demo
            </a>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Products</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Each product is designed to solve a distinct enterprise challenge — from
              file synchronization to advanced analytics and secure communications.
            </p>
          </div>

          <div className="space-y-24">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`flex flex-col md:flex-row items-center gap-10 ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className="w-full md:w-[55%]">
                  <Link
                    to="/products/$productId"
                    params={{ productId: product.id.toString() }}
                    className="block group"
                  >
                    <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden border shadow-sm group-hover:shadow-md transition-shadow">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Link>
                </div>

                {/* Content */}
                <div className="w-full md:w-[45%]">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                    {product.category}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mt-1 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 leading-relaxed mb-5">
                    {product.shortDescription}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {product.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                        <svg
                          className="w-4 h-4 text-green-500 flex-shrink-0"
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

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">
                        ${product.price.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-400">/year</span>
                    </div>
                    <Link
                      to="/products/$productId"
                      params={{ productId: product.id.toString() }}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
                    >
                      Learn more
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16 px-4 mb-0">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-3">
            Not sure which product is right for you?
          </h2>
          <p className="text-blue-100 mb-6">
            Use our AI product advisor — click the chat button in the bottom right to
            get a personalized recommendation in seconds.
          </p>
          <p className="text-sm text-blue-200 font-medium">
            ↘ Try the AI advisor
          </p>
        </div>
      </section>
    </div>
  )
}

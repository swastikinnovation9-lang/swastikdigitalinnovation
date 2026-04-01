import { Link } from '@tanstack/react-router'

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <span className="text-lg font-bold text-gray-900">TechSuite</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            Products
          </Link>
          <a
            href="#"
            className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            Pricing
          </a>
          <a
            href="#"
            className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            Docs
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden sm:block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Sign in
          </a>
          <a
            href="#"
            className="text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </div>
    </header>
  )
}

import { Link, createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import products from '@/data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

function ProductsIndex() {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.category)))],
    [],
  )
  const [activeCategory, setActiveCategory] = useState('All')

  const visibleProducts =
    activeCategory === 'All'
      ? products
      : products.filter((product) => product.category === activeCategory)

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-5 py-6 flex items-center justify-between">
          <span className="text-2xl font-semibold tracking-tight">
            Northfield &amp; Co.
          </span>
          <span className="text-sm text-neutral-500 hidden sm:block">
            Everyday clothing, made to last
          </span>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-5 pt-14 pb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Clothing for the long run
        </h1>
        <p className="text-neutral-600 max-w-xl mx-auto">
          Thoughtfully made essentials in durable fabrics, designed to
          outlast the season.
        </p>
      </section>

      <nav className="max-w-7xl mx-auto px-5 mb-12 flex flex-wrap gap-2 justify-center">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              activeCategory === category
                ? 'bg-neutral-900 text-white border-neutral-900'
                : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
            }`}
          >
            {category}
          </button>
        ))}
      </nav>

      <div className="max-w-7xl mx-auto px-5 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-neutral-200 overflow-hidden flex flex-col"
            >
              <Link
                to="/products/$productId"
                params={{ productId: product.id.toString() }}
                className="block"
              >
                <div className="w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>
              <div className="p-5 flex flex-col flex-1">
                <span className="text-xs uppercase tracking-wide text-neutral-400 mb-1">
                  {product.category}
                </span>
                <Link
                  to="/products/$productId"
                  params={{ productId: product.id.toString() }}
                >
                  <h2 className="text-lg font-semibold mb-2">
                    {product.name}
                  </h2>
                </Link>
                <p className="text-sm text-neutral-600 mb-4 flex-1">
                  {product.shortDescription}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold">
                    ${product.price.toLocaleString()}
                  </div>
                  <BuyButton productId={product.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

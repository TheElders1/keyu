import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import products from '../../data/products'
import { BuyButton } from '@/components/BuyButton'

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
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="flex flex-col md:flex-row gap-8 p-5 max-w-6xl mx-auto">
        <div className="w-full md:w-[55%]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-2xl object-cover"
          />
        </div>

        <div className="w-full md:w-[45%] p-8">
          <Link to="/" className="inline-block mb-4 text-sm text-neutral-500">
            &larr; Back to all products
          </Link>
          <span className="text-xs uppercase tracking-wide text-neutral-400 mb-1 block">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="mb-6 text-neutral-600">{product.description}</p>

          <div className="mb-6">
            <div className="text-sm font-medium mb-2">Size</div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                    selectedSize === size
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">
              ${product.price.toLocaleString()}
            </div>
            <BuyButton productId={product.id} />
          </div>
        </div>
      </div>
    </div>
  )
}

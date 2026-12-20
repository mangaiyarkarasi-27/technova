
import { useState } from 'react'

import {
  ArrowRight,
  ArrowUpRight,
  Search
} from 'lucide-react'

import products from '../data/products'

const categories = [
  'All Laptops',
  'Professional',
  'Gaming',
  'Everyday'
]

function Products() {
  const [activeCategory, setActiveCategory] = useState('All Laptops')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'All Laptops' ||
      product.category === activeCategory

    const matchesSearch =
      `${product.name} ${product.brand} ${product.processor}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const formatPrice = (price) =>
    `₹${price.toLocaleString('en-IN')}`

  return (
    <section
      id="products"
      className="section section-light"
    >
      <div className="container">

        {/* SECTION HEADING */}

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">

          <div className="max-w-[600px]">

            <span className="section-label">
              OUR COLLECTION
            </span>

            <h2 className="section-title">
              Find your next
              <span className="text-[#86868b]"> favourite.</span>
            </h2>

            <p className="section-description">
              Explore a carefully selected collection of
              laptops designed for work, creativity and play.
            </p>

          </div>

          {/* SEARCH */}

          <div className="relative w-full lg:w-[290px]">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b]"
            />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search laptops..."
              aria-label="Search laptops"
              className="w-full h-[48px] pl-11 pr-4 rounded-full bg-white border border-[#e5e5e7] text-sm text-[#171717] placeholder:text-[#999] outline-none focus:border-[#171717] transition-colors"
            />

          </div>

        </div>

        {/* CATEGORY FILTERS */}

        <div className="flex items-center gap-3 overflow-x-auto pb-3 mb-8">

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`shrink-0 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-[#171717] text-white'
                  : 'bg-white text-[#6e6e73] border border-[#e5e5e7] hover:border-[#171717] hover:text-[#171717]'
              }`}
            >
              {category}
            </button>

          ))}

        </div>

        {/* PRODUCT GRID */}

        {filteredProducts.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

            {filteredProducts.map((product) => (

              <article
                key={product.id}
                className="product-card group"
              >

                {/* PRODUCT IMAGE */}

                <div className="relative overflow-hidden bg-[#f5f5f7]">

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="product-image group-hover:scale-[1.04] transition-transform duration-500"
                  />

                  <span className="absolute top-4 left-4 bg-white px-3 py-1.5 rounded-full text-[9px] font-bold tracking-[1px] text-[#55555a]">
                    {product.badge}
                  </span>

                  <span className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-semibold text-[#6e6e73]">
                    {product.brand}
                  </span>

                </div>

                {/* PRODUCT DETAILS */}

                <div className="p-5">

                  <p className="text-[10px] font-bold tracking-[1.5px] text-[#86868b] uppercase">
                    {product.category}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-[#171717]">
                    {product.name}
                  </h3>

                  {/* SPECIFICATIONS */}

                  <div className="mt-4 flex flex-col gap-2">

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#86868b]">
                        Processor
                      </span>
                      <span className="font-medium text-[#444448]">
                        {product.processor}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#86868b]">
                        Memory
                      </span>
                      <span className="font-medium text-[#444448]">
                        {product.ram}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#86868b]">
                        Storage
                      </span>
                      <span className="font-medium text-[#444448]">
                        {product.storage}
                      </span>
                    </div>

                  </div>

                  {/* PRICE */}

                  <div className="mt-5 pt-4 border-t border-[#e5e5e7]">

                    <p className="text-[10px] text-[#86868b] mb-1">
                      Sample listed price
                    </p>

                    <p className="text-xl font-bold text-[#171717]">
                      {formatPrice(product.price)}
                    </p>

                  </div>

                  {/* ENQUIRY */}

                  <a
                    href="#contact"
                    className="mt-5 w-full flex items-center justify-center gap-2 rounded-full bg-[#171717] text-white py-3 text-xs font-semibold hover:bg-[#333333] transition-colors"
                  >
                    Enquire Now
                    <ArrowUpRight size={15} />
                  </a>

                </div>

              </article>

            ))}

          </div>

        ) : (

          <div className="py-16 text-center bg-white rounded-2xl border border-[#e5e5e7]">

            <Search
              size={28}
              className="mx-auto text-[#86868b] mb-4"
            />

            <h3 className="text-lg font-bold text-[#171717]">
              No laptops found
            </h3>

            <p className="text-sm text-[#86868b] mt-2">
              Try another search or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm('')
                setActiveCategory('All Laptops')
              }}
              className="mt-5 text-sm font-semibold text-[#2463eb]"
            >
              Clear filters
            </button>

          </div>

        )}

        {/* BOTTOM LINK */}

        <div className="flex justify-center mt-12">

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#2463eb] transition-colors"
          >
            Need help choosing a laptop?
            <ArrowRight size={17} />
          </a>

        </div>

      </div>
    </section>
  )
}

export default Products

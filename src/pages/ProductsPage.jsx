import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/products/ProductCard'

function ProductsPage() {
  const { products, loading, error } = useProducts()
  const [category, setCategory] = useState('all')

  const categories = [...new Set(products.map((product) => product.category))]
  const filteredProducts =
    category === 'all'
      ? products
      : products.filter((product) => product.category === category)

  return (
    <div className="py-5">
      <div className="container">
        <h1 className="text-center mb-2">Productos</h1>
        <p className="text-center text-muted mb-4">
          Filtra por categoría y encuentra lo que buscas
        </p>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
          </div>
        )}

        {error && <p className="text-center text-danger py-5">{error}</p>}

        {!loading && !error && (
          <>
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              <button
                className={`btn ${
                  category === 'all' ? 'btn-dark' : 'btn-outline-dark'
                }`}
                onClick={() => setCategory('all')}
              >
                Todos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`btn ${
                    category === cat ? 'btn-dark' : 'btn-outline-dark'
                  }`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredProducts.length === 0 ? (
              <p className="text-center text-muted">
                No hay productos en esta categoría.
              </p>
            ) : (
              <div className="row g-4">
                {filteredProducts.map((product) => (
                  <div
                    className="col-sm-6 col-md-4 col-lg-3"
                    key={product.id}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default ProductsPage

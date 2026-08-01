import { useProducts } from '../../hooks/useProducts'
import ProductCard from '../products/ProductCard'

function Categories() {
  const { products, loading, error } = useProducts()

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    )
  }

  if (error) {
    return <p className="text-center text-danger py-5">{error}</p>
  }

  const categories = [...new Set(products.map((product) => product.category))]
  const featuredProducts = categories
    .map((category) => products.find((product) => product.category === category))
    .filter(Boolean)

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-center mb-1">Nuestras categorías</h2>
        <p className="text-center text-muted mb-4">
          Un producto destacado de cada categoría
        </p>
        <div className="row g-4">
          {featuredProducts.map((product) => (
            <div className="col-sm-6 col-lg-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories

import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/formatters'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="card h-100 shadow-sm product-card">
      <div
        className="d-flex justify-content-center align-items-center p-3"
        style={{ height: '220px' }}
      >
        <img
          src={product.image}
          className="img-fluid h-100 object-fit-contain"
          alt={product.title}
        />
      </div>
      <div className="card-body d-flex flex-column">
        <p className="text-uppercase text-muted small mb-1">
          {product.category}
        </p>
        <h5
          className="card-title text-truncate"
          title={product.title}
        >
          {product.title}
        </h5>
        <p className="card-text text-muted small product-description">
          {product.description}
        </p>
        <div className="mt-auto d-flex justify-content-between align-items-center pt-3">
          <span className="fs-5 fw-bold">{formatPrice(product.price)}</span>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(product)}
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

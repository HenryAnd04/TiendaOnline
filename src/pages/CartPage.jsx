import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/formatters'

function CartPage() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="py-5">
        <div className="container text-center">
          <h2 className="mb-3">Tu carrito está vacío</h2>
          <p className="text-muted mb-4">
            Explora nuestros productos y agrégalos al carrito.
          </p>
          <Link to="/productos" className="btn btn-primary">
            Ver productos
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-5">
      <div className="container">
        <h1 className="mb-4">Tu carrito</h1>
        <div className="row g-4">
          <div className="col-lg-8">
            {cartItems.map((item) => (
              <div className="card shadow-sm mb-3" key={item.id}>
                <div className="row g-0 align-items-center p-3">
                  <div className="col-3 col-md-2">
                    <img
                      src={item.image}
                      className="img-fluid object-fit-contain"
                      style={{ height: '80px' }}
                      alt={item.title}
                    />
                  </div>
                  <div className="col-9 col-md-6">
                    <h5 className="mb-1" style={{ fontSize: '1rem' }}>
                      {item.title}
                    </h5>
                    <p className="text-muted small mb-0">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <div className="col-8 col-md-2 d-flex align-items-center gap-2 mt-2 mt-md-0">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="fw-semibold">{item.quantity}</span>
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="col-4 col-md-2 text-end mt-2 mt-md-0">
                    <p className="fw-bold mb-1">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <button
                      className="btn btn-link text-danger btn-sm p-0"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Resumen</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span>Productos ({cartCount})</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <span className="fs-5">Total</span>
                  <span className="fs-5 fw-bold">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
                <button className="btn btn-success w-100 mb-2">
                  Finalizar compra
                </button>
                <button
                  className="btn btn-outline-danger w-100"
                  onClick={clearCart}
                >
                  Vaciar carrito
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage

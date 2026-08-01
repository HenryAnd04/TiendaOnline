import { Link } from 'react-router-dom'

function Footer() {
  const categories = ['Electrónica', 'Joyería', 'Ropa de hombre', 'Ropa de mujer']

  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5 className="fw-bold">TiendaOnline</h5>
            <p className="text-secondary mb-0">
              Tu tienda de confianza para comprar online los mejores productos
              al mejor precio.
            </p>
          </div>
          <div className="col-6 col-lg-2">
            <h6 className="fw-bold">Enlaces</h6>
            <ul className="list-unstyled">
              <li>
                <Link className="text-decoration-none text-secondary" to="/">
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  className="text-decoration-none text-secondary"
                  to="/productos"
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link
                  className="text-decoration-none text-secondary"
                  to="/carrito"
                >
                  Carrito
                </Link>
              </li>
              <li>
                <Link
                  className="text-decoration-none text-secondary"
                  to="/contacto"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h6 className="fw-bold">Categorías</h6>
            <ul className="list-unstyled text-secondary">
              {categories.map((category) => (
                <li key={category}>{category}</li>
              ))}
            </ul>
          </div>
          <div className="col-lg-3">
            <h6 className="fw-bold">Contacto</h6>
            <ul className="list-unstyled text-secondary">
              <li>Av. Principal 123</li>
              <li>soporte@tiendaonline.com</li>
              <li>+1 234 567 890</li>
            </ul>
          </div>
        </div>
        <div className="border-top border-secondary pt-3 mt-4 text-center text-secondary small">
          © {new Date().getFullYear()} TiendaOnline. Todos los derechos
          reservados.
        </div>
      </div>
    </footer>
  )
}

export default Footer

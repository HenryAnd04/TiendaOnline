import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero text-white text-center">
      <div className="container py-5">
        <h1 className="display-4 fw-bold">Bienvenido a TiendaOnline</h1>
        <p className="lead mx-auto mb-4" style={{ maxWidth: '650px' }}>
          Descubre los mejores productos de electrónica, moda y mucho más, con
          envíos rápidos y precios increíbles.
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <Link to="/productos" className="btn btn-light btn-lg">
            Ver productos
          </Link>
          <Link
            to="/contacto"
            className="btn btn-outline-light btn-lg"
          >
            Contáctanos
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero

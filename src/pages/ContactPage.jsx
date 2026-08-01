import { useState } from 'react'

function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="py-5">
      <div className="container">
        <h1 className="text-center mb-2">Contacto</h1>
        <p className="text-center text-muted mb-5">
          ¿Tienes dudas? Escríbenos y te responderemos a la brevedad.
        </p>

        <div className="row g-5">
          <div className="col-lg-5">
            <h5 className="mb-3">Información de contacto</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <strong>Dirección:</strong> Av. Principal 123
              </li>
              <li className="mb-2">
                <strong>Teléfono:</strong> +1 234 567 890
              </li>
              <li className="mb-2">
                <strong>Email:</strong> soporte@tiendaonline.com
              </li>
              <li className="mb-2">
                <strong>Horario:</strong> Lun a Vie, 9:00 - 18:00
              </li>
            </ul>
          </div>

          <div className="col-lg-7">
            {sent ? (
              <div className="alert alert-success" role="alert">
                ¡Gracias por contactarnos! Te responderemos muy pronto.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="name">
                    Nombre
                  </label>
                  <input
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Tu nombre"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="email">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    placeholder="tucorreo@ejemplo.com"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="message">
                    Mensaje
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Escribe tu mensaje"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage

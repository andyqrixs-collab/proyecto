
import React from 'react'
import './Testimonios.css'

const testimonios = [
  {
    nombre: 'María González',
    inicial: 'M',
    servicio: 'Trámites personales',
    opinion: 'Excelente atención, me brindaron apoyo durante todo mi trámite. Muy amables y profesionales.',
    estrellas: 5
  },
  {
    nombre: 'Carlos Hernández',
    inicial: 'C',
    servicio: 'Gestoría vehicular',
    opinion: 'Recibí una atención muy buena, resolvieron mis dudas y me orientaron en todo momento.',
    estrellas: 5
  },
  {
    nombre: 'Ana Martínez',
    inicial: 'A',
    servicio: 'Servicios digitales',
    opinion: 'Me ayudaron con mis documentos de manera rápida y sencilla. Recomiendo mucho su servicio.',
    estrellas: 5
  },
  {
    nombre: 'José Ramírez',
    inicial: 'J',
    servicio: 'Servicios escolares',
    opinion: 'Muy buen servicio, me apoyaron con mis trabajos y presentaciones. Todo quedó excelente.',
    estrellas: 5
  }
]

function Testimonios() {
  return (
    <section className="testimonios" id="testimonios">
      <div className="testimonios-header">
        <span className="testimonios-subtitulo">
          OPINIONES DE NUESTROS CLIENTES
        </span>

        <h2>¿Qué dicen de nosotros?</h2>

        <p>
          La confianza de nuestros clientes es nuestra mayor satisfacción.
          Conoce algunas opiniones sobre nuestros servicios.
        </p>
      </div>

      <div className="testimonios-container">
        {testimonios.map((testimonio, index) => (
          <div className="testimonio-card" key={index}>

            <div className="testimonio-estrellas">
              {'★'.repeat(testimonio.estrellas)}
            </div>

            <p className="testimonio-opinion">
              "{testimonio.opinion}"
            </p>

            <div className="testimonio-cliente">
              <div className="testimonio-avatar">
                {testimonio.inicial}
              </div>

              <div>
                <h3>{testimonio.nombre}</h3>
                <span>{testimonio.servicio}</span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonios

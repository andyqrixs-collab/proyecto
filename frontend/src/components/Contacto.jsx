
import React from 'react'
import './Contacto.css'

function Contacto() {
  return (
    <section className="contacto" id="contacto">

      <div className="contacto-header">
        <span>ESTAMOS PARA AYUDARTE</span>
        <h2>Contáctanos</h2>
        <p>
          En Ciber Nelly estamos para brindarte atención y apoyo
          en tus trámites y servicios.
        </p>
      </div>

      <div className="contacto-container">

        <div className="contacto-info">

          <h3>¡Ponte en contacto con nosotros!</h3>

          <p>
            Estamos disponibles para atender tus dudas,
            consultas y solicitudes de servicio.
          </p>

          <div className="contacto-item">
            <div className="contacto-icono">📱</div>
            <div>
              <h4>Teléfono / WhatsApp</h4>
              <a href="https://wa.me/525572853345" target="_blank" rel="noreferrer">
                55 7285 3345
              </a>
            </div>
          </div>

          <div className="contacto-item">
            <div className="contacto-icono">📘</div>
            <div>
              <h4>Facebook</h4>
              <a
                href="https://www.facebook.com/share/1Z8szqyxdX/"
                target="_blank"
                rel="noreferrer"
              >
                Ciber Nelly
              </a>
            </div>
          </div>

          <div className="contacto-item">
            <div className="contacto-icono">💬</div>
            <div>
              <h4>Atención personalizada</h4>
              <p>Comunícate con nosotros para recibir información.</p>
            </div>
          </div>

          <a
            className="contacto-boton"
            href="https://wa.me/525572853345"
            target="_blank"
            rel="noreferrer"
          >
            Enviar mensaje por WhatsApp
          </a>

        </div>

        <div className="contacto-extra">
          <div className="contacto-decoracion">✦</div>
          <h3>CIBER NELLY</h3>
          <p>
            Tu apoyo confiable en trámites, documentos
            y servicios digitales.
          </p>
          <div className="contacto-linea"></div>
          <span>¡Será un gusto atenderte!</span>
        </div>

      </div>

      <div className="contacto-fuente">
        <p>
          <strong>Fuentes de información:</strong>
        </p>
        <p>
          La información de Ciber Nelly fue recopilada
          a través de su página de Facebook y su canal de WhatsApp.
        </p>
      </div>

    </section>
  )
}

export default Contacto

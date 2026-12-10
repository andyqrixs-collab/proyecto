
import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-info">
          <h2>CIBER <span>NELLY</span></h2>
          <p>
            Tu apoyo confiable en trámites, documentos,
            servicios digitales y escolares.
          </p>
        </div>

        <div className="footer-links">
          <h3>Enlaces rápidos</h3>
          <a href="#inicio">Inicio</a>
          <a href="#sobre-nosotros">Sobre nosotros</a>
          <a href="#productos">Servicios</a>
          <a href="#testimonios">Testimonios</a>
          <a href="#contacto">Contacto</a>
        </div>

        <div className="footer-contacto">
          <h3>Contáctanos</h3>
          <p>📱 55 7285 3345</p>

          <a href="https://wa.me/525572853345"
             target="_blank" rel="noreferrer">
            WhatsApp
          </a>

          <a href="https://www.facebook.com/share/1Z8szqyxdX/"
             target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>

      </div>

      <div className="footer-integrantes">
        <h3>Desarrollado por</h3>

        <div className="footer-nombres">
          <p>Italia Valentina Perez Mejia</p>
          <p>Nadia Nahomi Ibañez Solis</p>
          <p>Vanessa Linette Mares Roldan</p>
          <p>Lya Espinoza Acosta</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Ciber Nelly.
          Todos los derechos reservados.
        </p>
        <p>Sitio web informativo.</p>
      </div>

    </footer>
  )
}

export default Footer

import foto1 from '../assets/imagenes/imagen1.png'
import foto2 from '../assets/imagenes/imagen2.png'
import foto3 from '../assets/imagenes/imagen3.png'
import miVideo from '../assets/videos/video.mp4'

function Galeria() {
  return (
    <section id="galeria">
      <h2>Galería</h2>
      <p>Conoce nuestro ciber.</p>

      <img src={foto1} alt="Foto 1 del ciber" />
      <img src={foto2} alt="Foto 2 del ciber" />
      <img src={foto3} alt="Foto 3 del ciber" />

      <video src={miVideo} controls width="100%"></video>
    </section>
  )
}

export default Galeria
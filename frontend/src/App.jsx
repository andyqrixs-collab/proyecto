import Header from './components/Header.jsx'
import Navbar from './components/Navbar.jsx'
import Inicio from './components/Inicio.jsx'
import Ubicacion from './components/Ubicacion.jsx'
import SobreNosotros from './components/SobreNosotros.jsx'
import MisionVision from './components/MisionVision.jsx'
import Productos from './components/Productos.jsx'
import Precios from './components/Precios'
import Clientes from './components/Clientes.jsx'
import Galeria from './components/Galeria.jsx'
import Testimonios from './components/Testimonios.jsx'
import Contacto from './components/Contacto.jsx'
import RedesSociales from './components/RedesSociales.jsx'
import AvisodePrivacidad from './components/AvisoDePrivacidad.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <Navbar />
      <Inicio />
      <Ubicacion />
      <SobreNosotros />
      <MisionVision />
      <Productos />
      <Precios/>
      <Clientes />
      <Galeria />
      <Testimonios />
      <Contacto />
      <RedesSociales />
      <AvisodePrivacidad />
      <Footer />
    </>
  )
}

export default App
import hero from '../assets/imagenes/hero.png'

function Header() {
  return (
    <header>
      <img src={hero} alt="Ciber Nelly" />
      <h1>CIBER NELLY</h1>
      <p>Todo lo que necesitas en un solo lugar</p>
      <a href="#productos">Ver Productos</a>
    </header>
  )
}

export default Header
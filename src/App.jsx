import Header from "./Componente/Header"
import './App.css'
import { Link,Routes, Route } from "react-router-dom"
import Habitacion from "./Componente/Habitacion"
import Servicios from "./Componente/Servicios"
import Inicio from "./Componente/Inicio"
import Articulo from "./Componente/Articulo"
import Footer from "./Componente/Footer"


function App() {
   

    
  return (
    <>
      <div className="container">
        <Header className='h'>
        <h2>Bienvenido a nuestro hotel</h2>
        <nav className="nav">
          <ul>
             
            <li className="link"><Link to='/'>Inicio</Link></li>
            <li className="link"><Link to='/Habitaciones'>Habitaciones</Link></li>
            <li className="link"><Link to='/Servicios'>Servicios</Link></li>

          </ul>
        </nav>
        </Header>
     
          <Routes>
          <Route path='/' element={<Inicio />} />
          <Route path='/habitaciones' element={<Habitacion />} />
           <Route path='/Servicios' element={<Servicios />} />
        </Routes>
      
      </div> 
      <div>
        <section className="section"> 
        < Articulo />
        </section>
      </div>
      <br/><br /><br />
      <footer>
         < Footer />
      </footer>
     
    
    </>
  )
}

export default App

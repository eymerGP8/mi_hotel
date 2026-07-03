import React from 'react'
import Habitaciones from './Habitaciones'
import sencilla from '../assets/Imagenes/Habitaciones/sencilla.png'
import estandar from '../assets/Imagenes/Habitaciones/estandar.png'
import premiun from '../assets/Imagenes/Habitaciones/premiun.png'



function Habitacion( props) {
  return (
    <>
    <div>
      <br /><br />
      <p> nuestras Habitaciones</p>
      <Habitaciones
       nombre= "Habitacion sencilla"
       img= {sencilla}
       descripcion= "Una habitación cómoda y acogedora, ideal para una o dos personas. Cuenta con una cama confortable, baño privado, televisión, conexión Wi-Fi y un ambiente tranquilo para garantizar una estancia agradable y relajante."
      />
      <Habitaciones
       nombre= "Habitacion estandar"
       img= {estandar}
       descripcion= "Una habitación cómoda y acogedora, ideal para una o dos personas. Cuenta con una cama confortable, baño privado, televisión, conexión Wi-Fi y un ambiente tranquilo para garantizar una estancia agradable y relajante."
      />
       <Habitaciones
       nombre= "Habitacion estandar"
       img= {premiun}
       descripcion= "Una habitación cómoda y acogedora, ideal para una o dos personas. Cuenta con una cama confortable, baño privado, televisión, conexión Wi-Fi y un ambiente tranquilo para garantizar una estancia agradable y relajante."
      />
      
     
    </div>
   
    </>
  )
}

export default Habitacion
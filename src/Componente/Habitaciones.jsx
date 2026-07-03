
import React from 'react'
import './HojasDeEstilo/Habitaciones.css'


function Habitaciones(props) {

  return (
   <>
   <div className='container-habitaciones'>
    <img  className="imagenes-habitacion" src={props.img} alt={props.nombre} />
    <div className='contenedor-parrafo'>
    <p className='nombre-parrafo'><strong>{props.nombre}</strong></p>
    <p>{props.descripcion}</p>

    </div>

   </div>
   
   </>
  
   

  )
}

export default Habitaciones
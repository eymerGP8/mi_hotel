
import React from 'react'
import './HojasDeEstilo/Servicio.css'

function Servicio({user}) {
    const {nombre,descripcion,img}= user
  return (
    <>
    <div>
    <div className='container-servicios'>
     <img  className="imagen-servicio" src={user.img} />
     <div className='servicio'>
        <h3 className='ser-nombre'>{user.nombre}</h3>
        <p>{user.descripcion}</p>

     </div>
      </div>
      </div>
    </>
  )
}

export default Servicio
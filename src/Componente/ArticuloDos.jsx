
import React from 'react'
import './HojasDeEstilo/ArticuloDos.css'

function ArticuloDos({ servicio }) {

    const{nombre,img,descripcion}= servicio;


  return (
    <>
    <div className='container-articuloDos'>
        <img  className="img" src={img} />
        <h3>{nombre}</h3>
        <p>{descripcion}</p>
    </div>
    </>
  )
}

export default ArticuloDos
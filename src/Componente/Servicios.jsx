import React from 'react'
import restaurante from  '../assets/Imagenes/Iconos/restaurante.png'
import evento from '../assets/Imagenes/Iconos/evento.png'
import Servicio from './Servicio'

function Servicios(props) {
    const servicios=[{
        nombre: "Restaurante",
        img :restaurante,
        descripcion:"Disfruta de una experiencia gastronómica agradable en nuestro restaurante Zafiro."
        },
      {
        nombre: "Eventos",
        img : evento,
        descripcion: "Nuestro salón de eventos es un espacio cómodo y elegante, ideal para reuniones, conferencias, celebraciones y eventos especiales."
        

      }
      ]

  return (
    <>
    <div>
      {servicios.map((servicio)=>{
        return(
          < Servicio  user={servicio} />
        )

      })}
    </div>
    
    
    </>
  )
}

export default Servicios
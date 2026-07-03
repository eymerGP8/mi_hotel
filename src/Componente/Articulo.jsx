
import React from 'react'
import ArticuloDos from './ArticuloDos'
import './HojasDeEstilo/Articulo.css'
import psicina from '../assets/Imagenes/Iconos/psicina.png'
import spa from '../assets/Imagenes/Iconos/spa.png'
import barra from '../assets/Imagenes/Iconos/barra.png'
import gimnasio from '../assets/Imagenes/Iconos/gimnasio.png'



function Articulo() {
    const Servicios=[
            {
                nombre:"Psicina",
                img:psicina,
                descripcion: "Relajate y Disfruta"
            },
            {
                nombre:"Spa",
                img:spa,
                descripcion: "Espacio tranquilo"

            },
            {
                 nombre:"Bar",
                img:barra,
                descripcion: "Cocteleria de autor"  
            },
            {
                 nombre:"Gimnasio",
                img:gimnasio,
                descripcion: "Entrena Motivado"  
            }
            ]


  return (
    <> 
    <div className='container-articulo'>
        <h2>Experiencias</h2>
        <br /><br />
    <section className='section-articulo'> 
        {Servicios.map((servicio)=>{
            return(
                < ArticuloDos  servicio={servicio}/>
            )
        })}
    </section>

    </div>
    </>
  )
}

export default Articulo 
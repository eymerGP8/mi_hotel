
import React from 'react'
import './HojasDeEstilo/Inicio.css'
import hotel from '../assets/Imagenes/hotel.png'

function Incio() {
  return (
    <>
    <div className='container'>
      <div className='header-inicio'>
    <h2 className='h2-titulo'>Conoce nuestro hotel</h2>
    <img className='Imagen' src={hotel} alt='hotel_zafiro' />
    </div>
    <br/>
    <p className='parrafo-inicio'> 

El Hotel Zafiro es un espacio diseñado para brindar comodidad, tranquilidad y una experiencia inolvidable a cada uno de nuestros huéspedes. Ubicado en un entorno acogedor, combinamos elegancia, excelente servicio y modernas instalaciones para garantizar una estancia placentera tanto para viajeros de negocios como para turistas.

Nuestro hotel cuenta con habitaciones cómodas y bien equipadas, áreas de descanso, conexión Wi-Fi, servicio de atención personalizada y diversas comodidades pensadas para satisfacer las necesidades de nuestros visitantes. En el Hotel Zafiro nos esforzamos por ofrecer un ambiente cálido y familiar, donde cada huésped se sienta como en casa.

Lo invitamos a descubrir un lugar donde el confort, la calidad y la hospitalidad se unen para hacer de su visita una experiencia única.
</p>
    </div>

    </>
    
  )
}

export default Incio
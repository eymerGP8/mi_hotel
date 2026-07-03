
import React from 'react'
import './HojasDeEstilo/Header.css'

function Header({ children}) {
  return (
    <>
    <header className='header'>
     <h1 className='h1'>HOTEL ZAFIRO</h1>
     {children}
     </header>
    </>
    
  )
}

export default Header
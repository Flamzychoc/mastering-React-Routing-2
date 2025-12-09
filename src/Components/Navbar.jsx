import React from 'react'
import dart from '../assets/dart.png'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {

    const Navigate = useNavigate()

  return (
    <div className='navbar'>
      <img src={dart} alt='' width={"90px"}/>
      <ul>
        <NavLink to="/"><li>Home</li></NavLink>
        <NavLink to="/product" ><li>Products</li></NavLink>
        <NavLink to="/about" ><li>About</li></NavLink>
        <NavLink to="/contact"><li>Contact</li></NavLink>
        <NavLink to="/jobs"><li>Jobs</li></NavLink>
      </ul>
      <button onClick={() => Navigate(-1)}>Get Started</button>
    </div>
  )
}

export default Navbar

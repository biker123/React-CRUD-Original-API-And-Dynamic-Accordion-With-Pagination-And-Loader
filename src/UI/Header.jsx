import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <div className='header-main-sec'>
        <h1>React CRUD And Dynamic Accordion</h1>
        <ul>
            <li><NavLink to="/">CRUD With Axios Fake API</NavLink></li>    
            <li><NavLink to="/post-list">CRUD Tanstack Query Original API</NavLink></li>      
            <li><NavLink to="/accordion">Dynamic Accordion</NavLink></li>    
        </ul>
    </div>
  )
}

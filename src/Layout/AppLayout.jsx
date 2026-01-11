import React from 'react'
import Header from '../UI/Header'
import { Outlet } from 'react-router-dom'

export default function AppLayout() {
  return (
    <>
      <Header />
      <div className='app-layout-child-sec'>
        <Outlet />
      </div>  
    </>
  )
}

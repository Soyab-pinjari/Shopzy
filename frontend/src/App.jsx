import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Layout from './Layout'
import { Route, Routes } from 'react-router'
import Registration from './Pages/Registration'
import Login from './Pages/Login'
import ProductAdd from './Pages/ProductAdd'

function App() {
  return (
    // <div className="flex flex-wrap gap-4 p-10">

    //   <button className="btn-primary">
    //     Add to Cart
    //   </button>

    //   <button className="btn-secondary">
    //     Buy Now
    //   </button>

    //   <button className="btn-outline">
    //     View Details
    //   </button>

    //   <button className="btn-ghost">
    //     Cancel
    //   </button>

    // </div>
    <>
    <Routes>
     <Route path='/' element={<Layout/>}></Route>
      <Route path='/register' element={<Registration/>}>
      </Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/product' element={<ProductAdd/>}></Route>
    </Routes>

    </>
  );
}



export default App

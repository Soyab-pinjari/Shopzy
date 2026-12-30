// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import Layout from './Layout'
import { Route, Routes } from 'react-router'
import Registration from './Pages/Registration'
import Login from './Pages/Login'
import ProductAdd from './admin/Pages/ProductAdd'
// import { AllProducts, OrdersPage, UsersPage } from './Pages/AdminPages'
import AdminLayout from './admin/AdminLayout'
import Dashboard from './admin/Pages/Dashboard'
import AllProducts from './admin/Pages/AllProducts'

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
                {/* Admin Routes */}
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Dashboard />} />

                    <Route
                        path="create-product"
                        element={<ProductAdd />}
                    />
                    <Route path='products' element={<AllProducts/>}/>

                    {/* <Route path="products" element={<AllProducts />} />

                    <Route path="users" element={<UsersPage />} />

                    <Route path="orders" element={<OrdersPage />} /> */}

                    {/* <Route path="categories" element={<CategoriesPage />} />

                    <Route path="settings" element={<SettingsPage />} /> */}
                </Route>

                {/* Other application routes */}
                <Route path="*" element={<div>Page Not Found</div>} />
      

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

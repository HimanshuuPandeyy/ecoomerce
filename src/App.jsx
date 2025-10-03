import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import React,{lazy,Suspense, useState} from 'react'
import { ToastContainer } from 'react-toastify'
import { CartProvider } from './Cartcontext/Cartcontext.jsx'
import 'react-toastify/dist/ReactToastify.css'
const Home = lazy(() => import('./Pages/Home/Home.jsx'))
const Navbar = lazy(() => import('./compnent/Navbar/Navbar.jsx'))
const Footer = lazy(() => import('./compnent/Footer/Footer.jsx'))
const Contact = lazy(() => import('./Pages/Contact/Contact.jsx'))
const Menn = lazy(() => import('./Pages/Menn/Menn.jsx'))
const Women = lazy(() => import('./Pages/Women/Women.jsx'))
const Kids = lazy(() => import('./Pages/Kids/Kids.jsx'))
const Category = lazy(() => import('./compnent/Category/category.jsx'))
const CategoryPage = lazy(() => import('./Pages/CategoryPage/CategoryPage.jsx'))
const Cartpage = lazy(() => import('./Pages/Cartpage/Cartpage.jsx'))
const Checkout = lazy(() => import('./Pages/Checkout/Checkout.jsx'))

function App() {
  return (
    <>
    <CartProvider>
    <BrowserRouter>
    <Navbar/>
        <Suspense fallback={<div>Loading...</div>}>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/category' element={<Category/>}/>
    <Route path='/:gender/:type' element={<CategoryPage/>}/> 
    <Route path='/contact' element={<Contact/>}/>
    <Route path='/women' element={<Women/>}/>
    <Route path='/men' element={<Menn/>}/>
    <Route path='/kids' element={<Kids/>}/>
    <Route path='/cartpage' element={<Cartpage/>}/>
    <Route path='/checkout' element={<Checkout />}/>
    </Routes>
    </Suspense>
    <Footer/>
    </BrowserRouter>
          <ToastContainer 
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
      />
    </CartProvider>
    </>
  )
}
export default App;
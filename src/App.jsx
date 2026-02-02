import React from 'react'
import { Route, Routes } from 'react-router-dom'
import NotFound from '../Pages/NotFound'
import Landing from '../Pages/Landing'
import Home from '../Pages/Home'
import About from '../Pages/About'
import Navbar from './components/Navbar'
import MainLayout from './layout/MainLayout'
import Menu from '../Pages/Menu'
import Detail from '../Pages/Detail'



const App = () => {
  return (
    <div>
      <Routes>
        <Route index element={<Landing/>} />
         <Route path="/dashboard" element={<MainLayout/>}>
         <Route index element={<Home/>}/>
         <Route path="about" element={<About/>}/>
         <Route path="menu/:name" element={<Menu/>}/>
         <Route path="menu/detail/:id" element={<Detail/> }/>
         {/* <Route path="menu/detail/:name" element={<Detail/> }/> */}

        
         </Route>
         <Route path='*' element={<NotFound/>} />
      </Routes>
    </div>
  )
}

export default App
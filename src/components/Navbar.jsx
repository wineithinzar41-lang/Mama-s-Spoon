import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'


const Navbar = ({category}) => {
    const navigate =useNavigate();
    const location=useLocation();
    const showButton = location.pathname.startsWith("/dashboard/menu/detail/")
  return (
    <div>
        <div className="navbar sticky top-0 bg-base-100 shadow-sm">
  <div className="flex-1">
    <a onClick={() => {
    navigate("/");
    }} className="btn btn-ghost text-xl" >Cooking👨🏻‍🍳</a>
  </div>
  <div className="flex-none">
    <ul className="menu menu-horizontal px-1">
      <div className='flex'>
         <li className='pt-4 font-semibold'
      onClick={ () => {
        navigate("/dashboard");
      }}
      ><a>Home</a></li>
      <li
       onClick={ () => {
        navigate("/dashboard/about");
      }}
       ></li>    
       {/* <div className="navbar">
         {
      showButton && (
        <button className='btn btn-sm'
        onClick={ () => {
      
       return  navigate("/dashboard/menu/" + category?.strCategory);
     
    
      }}
        >&larr; Detail</button>
      )
    }
       </div> */}
      </div>
     

   
    </ul>
  </div>
</div>



    </div>

    
  )
}

export default Navbar
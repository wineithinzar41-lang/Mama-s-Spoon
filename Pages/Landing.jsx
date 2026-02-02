import React from 'react'
import { useNavigate } from 'react-router-dom';

const landing = () => {
  const navigate =useNavigate();
  return (
    
    <div className='container mx-auto h-screen '>
      <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content text-center">
    <div className="max-w-md flex flex-col justify-center items-center">
      <div>
         <img  src="https://cdn-icons-png.flaticon.com/128/1830/1830839.png" alt="img" />
      </div>
     
      <h1 className="text-5xl font-bold">Let Cook</h1>
      <p className="py-6">
        Our site will show you how to cook programmetically.
        Start by
        doing our toturials and enjoy with your special 
        person.
      </p>
      <button onClick= {() => {
        navigate("/dashboard");
      }} className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
    </div>
  )
}

export default landing
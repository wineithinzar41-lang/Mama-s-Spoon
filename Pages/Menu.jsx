import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Menu = () => {
    const {name} = useParams() ;
    const navigate =useNavigate();
    const [menuData,setMenuData] = useState();
     const [Loadiing,setLoading] =useState();
    

   const fetchData = async () => {
     try {
       setLoading(true)
      const res = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c="+ name);
     
      const {meals} =await res.json();
        console.log(meals);
    setLoading(false)
      setMenuData(meals);

    } catch (error) {
      console.log(error)
     }
   }
  //  console.log(menuData);

    useEffect(() => {
      fetchData();
    },[]);
    
    if(Loadiing) {
  return (
     <div className='h-screen flex flex-col items-center justify-center'>
      <span className='loading loanding-spinner loading-xl'></span>
     </div>
  );
 }

  return (
    <div className='   grid grid-cols-12 gap-5'>
         { menuData?.map((m) => {
              return (
                <div key={m.idMeal} className='flex flex-col gap-3 col-span-6 md:col-span-3 lg:col-span-2 justify-center items-center p-3  bg-[#fdfdfd] rounded-2xl shadow-xl'>
                  <img src={m.strMealThumb} className='h-50 md:h-30 w-full object-cover rounded-2xl ' alt="img" />
                  <div>{m.strMeal}</div>
                  <button className='btn bg-pink-500 text-white px-5 py-2 rounded-full 
shadow-[0_0_10px_rgba(236,72,153,0.6)] 
hover:bg-pink-600 hover:shadow-[0_0_18px_rgba(236,72,153,0.9)] 
transition'   
                 onClick={() => {
                  
                   navigate("/dashboard/menu/detail/" + m.idMeal);
                 }}
                 >Let Cooking</button>
                </div>
              )
          })
         }
    </div>
  )
}

export default Menu
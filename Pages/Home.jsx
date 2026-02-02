import React, { use, useEffect, useState } from 'react'
import CategoryCard from '../src/components/CategoryCard';

const Home = () => {

 const [categorylist, setCategorylist] = useState();
 const [loadiing,setLoading] =useState();

  const fetchData = async () => { 
    try {
      setLoading(true)
      const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    const {categories} =await res.json();
    setLoading(false)
    setCategorylist(categories);
    } catch (error) {
      console.log("Err is ",error)
    }
 };

 useEffect(() => {
    fetchData();
 },[]);

 if(loadiing) {
  return (
     <div className='h-screen flex flex-col items-center justify-center'>
      <span className='loading loanding-spinner loading-xl'></span>
     </div>
  );
 }

  return (
    <>
     {/* <div>Home</div> */}
     {/* <button className='btn bg-blue-500'
     onClick={ () => {
       fetchData();
     }}
     >Click</button> */}
     <div className='my-5 grid grid-cols-12   gap-5'>
         {
            categorylist?.map((item) => {
              return <CategoryCard category={item} key={item.idCategory}/>

   })} 
    
     </div>
    </>
  )
}

export default Home
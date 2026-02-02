import React from 'react'
import { useNavigate } from 'react-router-dom'

const CategoryCard = ({category}) => {
  console.log(category)
    const navigate =useNavigate();
  return (
    <div key={category.idCategory}
               className="col-span-12 md:col-span-3 lg:col-span-2  flex bg-base-200 rounded-3xl flex-col justify-center items-center gap-2 p-3 shadow-xl ">
                <img src={category.strCategoryThumb} alt="img" />
                <div className='text-2xl font-semibold '>{category.strCategory}</div>
                <button onClick={() => {
                    navigate("/dashboard/menu/" + category.strCategory)
                }}
                 className='btn bg-neutral text-neutral-content px-4 py-2 rounded-lg hover:opacity-90 transition'>Get start</button>
                
</div> 
  )
}

export default CategoryCard
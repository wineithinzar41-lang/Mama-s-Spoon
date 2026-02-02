import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const Detail = () => {
    const { id, name } = useParams(); 
    const [mealsData, setMealsData] = useState(); 
    const [loading, setLoading] = useState();
    const [menuData, setMenuData] = useState();

    const navigate = useNavigate()

    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + id);
            const { meals } = await res.json();
            setMealsData(meals ? meals[0] : null); 
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };
    console.log(mealsData)
    const secondData = async () => {
        try {
            const res = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=" + name);
            const { meals } = await res.json();
            setMenuData(meals);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchData();
        secondData();
    }, [id, name]);

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-screen ">
                <span className="loading loading-spinner loading-xl text-primary"></span>
            </div>
        );
    }

    return (
        <div className='  p-5  w-full container mx-auto rounded-2xl shadow-2xl mt-10'>
            <button className='btn border-none hover:bg-[#c5e3f6]/60  btn-sm bg-[#c5e3f6]' onClick={() => { 
                navigate("/dashboard/menu/"+ mealsData.strCategory)
             }}>&larr;back</button>
           
            {mealsData && (
                <>
                <div className=''>
                <div className=" flex flex-col justify-center pt-2 items-center">
                    <img 
                        className=' h-80 md:104 object-cover  rounded-xl shadow-lg w-150  ' 
                        src={mealsData.strMealThumb} 
                        alt={mealsData.strMeal} 
                    />
                    <div className="">
                         <div className='text-4xl font-semibold text-[#ea7dc7]  mt-4 '>
                        {mealsData.strArea}
                    </div>
                    <h2 className='text-xl font-semibold mt-2 '>{mealsData.strMeal}</h2>
                    
                    </div>
                    <div className="border-t border-gray-400 mt-10 w-full"></div>
                  
                  {/* cross two title */}

                </div>
                      
                 <div className=" flex gap-10">
                     
                      <div className="">
                         <div className="md:text-4xl  text-gray-600 text-xl font-semibold ">Ingredients</div>
                         <ul className='list-d pl-2 md:text-2xl text-gray-800 '>
                        <li >{mealsData.strIngredient1}</li>
                         <li >{mealsData.strIngredient2}</li>
                         <li >{mealsData.strIngredient3}</li>
                         <li >{mealsData.strIngredient4}</li>
                         <li >{mealsData.strIngredient5}</li>
                         <li >{mealsData.strIngredient6}</li>
                         <li >{mealsData.strIngredient7}</li>
                          <li >{mealsData.strIngredient8}</li>
                         <li >{mealsData.strIngredient9}</li>
                         <li >{mealsData.strIngredient10}</li>
                         <li >{mealsData.strIngredient11}</li>
        
                       </ul>
                    
                      </div>
                      {/*  Measure*/}
                      <div className="">
                      <div className="md:text-4xl md:pr-12  text-gray-600 text-xl font-semibold">Measure</div>
                       <ul className=' md:text-2xl text-gray-800 '>
                        <li>{mealsData.strMeasure1}</li>
                        <li>{mealsData.strMeasure2}</li>
                        <li>{mealsData.strMeasure3}</li>
                        <li>{mealsData.strMeasure4}</li>
                        <li>{mealsData.strMeasure5}</li>
                        <li>{mealsData.strMeasure6}</li>
                        <li>{mealsData.strMeasure7}</li>
                        <li>{mealsData.strMeasure8}</li>
                        <li>{mealsData.strMeasure9}</li>
                        <li>{mealsData.strMeasure10}</li>
                        <li>{mealsData.strMeasure11}</li>

                       </ul>
                      </div>
                        <div className= 'mt-3 hidden md:block bg-[#97a98b] pt-13  h-100 w-200 rounded-bl-[200px] rounded-tr-[200px]'>
                            <div className=' flex flex-col gap-2 justify-center items-center'>
                                  {/* <div className="">{mealsData.strYoutube}</div> */}
                     
                    <img className='h-20' src="https://cdn-icons-png.flaticon.com/128/450/450166.png" alt="img" />
                     <div className="font-semibold md:text-xl text-white ">If you want to cook after watching the youtube video,</div>
                     <div className="font-semibold md:text-xl text-white ">Start Right Now!</div>
                     <a className='btn' href={mealsData.strYoutube}>Get Start</a>
                     </div>
 
                            </div>
         
                       </div>
                       {/* Instruction */}

                     <div className="pt-8 flex flex-col gap-5 ">
                        <div className="border-b md:w-53 w-29 md:text-4xl  text-gray-600 text-xl font-semibold">Instructions</div>
                        <div className="text-justify text-xl">{mealsData.strInstructions}</div>
                     </div>

                {/* final header */}

                <div className='block md:hidden'>
                   <div className=" flex flex-col justify-center items-center  bg-[#97a98b] h-42 mt-5 rounded-bl-[80px] rounded-tr-[80px] ">
                   <img className='h-13' src="https://cdn-icons-png.flaticon.com/128/450/450166.png" alt="img" />
                   <div className="font-semibold text-white ">If you want to cook </div>
                    <div className="font-semibold text-white ">after watching the youtube video,</div>
                     <div className="font-semibold   text-white">Start Right Now!</div>
                     <a className='btn btn-sm' href={mealsData.strYoutube}>Get Start</a>
                </div>  
                </div>
              </div> 
             </>
            )}
       
        </div>
    );
}

export default Detail;
import React from 'react'
import { Link } from 'react-router-dom'

const FindJob = () => {
  return (
    <>
       <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 sm:mt-20 mt-10 px-1 pt-3 bg-stone-200 sm:h-120 h-180'>
            <div className='bg-orange-400 sm:h-105 h-105 lg:h-[28rem]'>
               <div className='sm:my-2 my-2 mx-2 sm:pl-8 pl-1 h-100 lg:h-108 bg-stone-100 shadow-2xl rounded-lg'>
                 <h2 className='text-2xl md:text-4xl lg:text-4xl font-bold text-orange-400 pt-15 md:pt-12 lg:pt-30 pb-4 px-4 mb-4 max-w-7xl mx-auto'>
                 Find Your Job Opportunity Here
                 </h2>
                 <p className='text-base md:text-2xl lg:text-base text-stone-700 font-normal leading-relaxed 
                    px-6 max-w-7xl mx-auto'>
                      Let us match you with opportunities that perfectly fit your profession and skills.
                     Explore all the most exciting job roles and take the next step in your career.
                 </p>
                  <div className="mt-10 md:mt-14 lg:mt-12 text-center ">
                   <Link to="/jobpage" className="inline-block bg-orange-500 text-white font-medium text-2xl md:text-3xl lg:text-xl px-12 md:px-20 lg:px-10 
                   py-3 md:py-4 lg:py-2 rounded-xl shadow-lg hover:bg-black transition duration-300 ease-in-out">
                     Find Job
                   </Link>
                 </div>
               </div>
              </div>
              <div className="w-full aspect-[4/3] sm:aspect-video md:h-96 lg:h-[28rem] bg-[url('/src/images/employee.jpg')]
                   bg-cover bg-center bg-no-repeat relative flex flex-col justify-end md:block image-render-auto">
               <div className="text-center bg-white text-orange-400 lg:w-2/5 md:w-3/5 w-4/5 mt-0 md:mt-16 lg:mt-24 h-12 md:h-22 lg:h-12
                sm:ml-28 ml-1 shadow-2xl mb-28 rounded-lg"> 
                   <p className="text-base sm:text-lg md:text-2xl lg:text-sm font-semibold leading-relaxed sm:py-2 py-2 ">
                         Skip The Stress And Find Job 
                      </p>
                </div>
              </div>
            
         </div>
    
    </>
  )
}

export default FindJob
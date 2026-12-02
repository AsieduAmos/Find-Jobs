import React from 'react'
import { Link } from 'react-router-dom' 

const PostJob = () => {
  return (
    <>
      <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 sm:mt-20 mt-10 px-1 pt-3 bg-stone-200 sm:h-120 h-180'>
     <div className='bg-stone-500 sm:h-105 h-105 lg:h-[28rem] '>
        <div className='sm:my-2 my-2 mx-3 sm:pl-8 pl-1 h-100 lg:h-108 bg-white shadow-2xl rounded-lg'>
          <h2 className='text-2xl md:text-4xl lg:text-4xl font-bold text-orange-400 pt-15 md:pt-12 lg:pt-30  pb-4 px-4 mb-4 max-w-7xl mx-auto'>
          Streamline Your Hiring Process
          </h2>
          <p className='text-base md:text-2xl lg:text-base text-stone-700 font-normal leading-relaxed 
             px-6 max-w-7xl mx-auto'>
             Post your job vacancies and connect with qualified employees. 
            Our platform is designed to help you find  the ideal candidate for your organization. 
          </p>
           <div className="mt-10 md:mt-14 lg:mt-12 text-center  ">
             <Link to="/Addjob" className="inline-block bg-orange-400 text-white font-medium text-2xl md:text-3xl lg:text-xl 
               px-12 md:px-20 lg:px-10 py-3 md:py-4 lg:py-2 rounded-xl shadow-lg hover:bg-orange-700 transition duration-300 ease-in-out">
              Add Job
            </Link>
          </div>
        </div>
       </div>
       <div className="w-full aspect-[4/3] sm:aspect-video md:h-96 lg:h-[28rem] bg-[url('/src/images/employer.png')]
            bg-cover bg-center bg-no-repeat relative flex flex-col justify-end md:block image-render-auto ">
        <div className="text-center bg-white text-orange-400 sm:w-3/5 w-full mt-0 md:mt-16 lg:mt-14 h-18 md:h-26 lg:h-18 sm:ml-38 ml-1 shadow-2xl
           mb-24 rounded-lg"> 
            <p className="text-base sm:text-lg md:text-2xl lg:text-sm font-semibold leading-relaxed sm:py-6 py-2 ">
                   Connect with the right talent for your organization
               </p>
         </div>
       </div>
     
  </div>   
    </>
  )
}

export default PostJob
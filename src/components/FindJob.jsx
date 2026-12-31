import React from 'react'
import { Link } from 'react-router-dom'
import youngM from '../images/youngM.png'

const FindJob = () => {
  return (
    <>
     <div className='text-center lg:mt-20 mt-26'>
          <div className='flex flex-col'>
            <h2 className='text-3xl md:text-5xl lg:text-3xl font-bold tracking-tighter '>
             <span className='text-orange-600'>
               Modernizing</span> the Job Search Experience
            </h2>
            <h2 className='text-3xl md:text-5xl lg:text-3xl pt-1 font-bold tracking-tighter'>
             Find Your Dream Job
             </h2>
           <p className='pt-6 text-slate-700 lg:flex hidden justify-center '>
            Know Your Worth And Explore All the Most Exciting Job Roles That Perfectly Fit Your Skills
          </p>
          
          </div>

          {/*Mobile view*/}
          <div className='lg:hidden flex flex-col px-4 md:px-8 text-lg md:text-2xl'>
            
           <p className='pt-8 px-8 text-slate-700 '>
             Know Your Worth And Explore All the Most Exciting Job Roles That Perfectly Fit Your Skills </p>
          </div>
            <div className='lg:ml-130 ml-18 mx-6 md:mx-20 mt-8'>
                    <img className='lg:w-3/5 w-full h-50 md:h-80 pointer-events-none select-none'
                  src={youngM} alt="youngman looking on phone" />
            </div>

            <p className='text-slate-700 lg:text-base md:text-2xl pt-6'>
            Skip The Stress In Finding Job
          </p>

      </div>


      
    </>
  )
}

export default FindJob
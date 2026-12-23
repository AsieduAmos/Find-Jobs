import React from 'react'
import { Link } from 'react-router-dom'

const FindJob = () => {
  return (
    <>
     <div className='text-center lg:mt-20 mt-26'>
        {/*Desktop view*/}
          <div className='hidden lg:flex flex-col'>
            <h2 className='text-3xl font-bold tracking-tighter '>
             <span className='text-orange-600'> Modernizing</span> the Job Search Experience
            </h2>
          <h2 className='text-3xl pt-1 font-bold tracking-tighter'> Find Your Dream Job</h2>
           <p className='pt-6 text-slate-700'>
            Know Your Worth And Explore All the Most Exciting Job Roles That Perfectly Fit Your Skills
          </p>
          </div>

          {/*Mobile view*/}
          <div className='lg:hidden flex flex-col px-4 md:px-8 text-lg md:text-2xl'>
            <h2 className=' text-3xl md:text-5xl font-bold tracking-tighter '>
             <span className='text-orange-600'> Modernizing</span> the Job Search Experience
            Find Your Dream Job
          </h2>
           <p className='pt-8 px-8 text-slate-700'>
             Know Your Worth And Explore All the Most Exciting Job Roles That Perfectly Fit Your Skills </p>
          </div>

      </div>


      
    </>
  )
}

export default FindJob
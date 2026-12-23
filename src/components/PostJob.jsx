import React from 'react'
import { Link } from 'react-router-dom' 
import man from '../images/man.png'


const PostJob = () => {
  return (
    <>

      <div>
        <div className='text-center lg:mt-20 mt-40  '>

          {/*Mobile view*/}
          <div className='lg:hidden flex flex-col px-2 md:px-8 text-lg md:text-2xl'>
            <p className=' text-3xl md:text-5xl font-bold '>
            Discover the Perfect <span className='text-orange-600'>Job Board </span> for
            Your Career or Hiring Needs
          </p>
           <p className='pt-10 text-slate-700'>
            Easily search, compare, and explore top-rated job </p>
            <p className='text-slate-700'> boards tailored to every industry whether you are </p>
          <p className='text-slate-700'> hiring or searching for your next bog opportunity</p>
          </div>

            {/*Desktop view*/}
          <div className='hidden lg:flex flex-col'>
            <p className='text-4xl font-bold '>
             Discover the Perfect <span className='text-orange-600'>Job Board </span> for
            </p>
          <p className='lg:text-4xl text-3xl pt-5 font-bold'> Your Career or Hiring Needs</p>
           <p className='pt-10 text-slate-700'>
            Easily search, compare, and explore top-rated job boards tailored to every industry
          </p>
          <p className='text-slate-700'>whether you are hiring or searching for your next bog opportunity</p>
          </div>
          
         
        </div>

       <div className='lg:ml-100 mx-6 md:mx-30 '>
          <img className='lg:w-3/5 w-full h-70 md:h-90 pointer-events-none select-none'
        src={man} alt="man and woman looking on a laptop" />
       </div>
       <div className="mt-10 md:mt-14 lg:mt-12 text-center  ">
        <p className='text-slate-800 lg:mb-8 mb-10 lg:text-base md:text-2xl'>
          Post Your Job Vacancies and Connect with Qualified Employees
        </p>
             <Link to="/Addjob" className=" w-4/5 lg:w-1/5 md:w-3/5 inline-block bg-white text-2xl md:text-3xl lg:text-base font-semibold hover:text-lg border border-stone-200
               px-16 py-3 md:py-4 lg:py-2 shadow-lg transition duration-300 ease-in-out text-slate-900">
              Add Job
            </Link>
          </div>

      </div>

    </>
  )
}

export default PostJob
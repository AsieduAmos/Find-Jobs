import React from 'react'
import { Link } from 'react-router-dom' 
import man from '../images/man.png'


const PostJob = () => {
  return (
    <>

      <div>
        <div className='text-center lg:mt-40 mt-50  '>

          {/*Mobile view*/}
          <div className='lg:hidden flex flex-col px-2 md:px-8 text-lg md:text-2xl'>
            <h1 className=' text-3xl md:text-5xl font-bold tracking-tighter '>
            Discover the Perfect <span className='text-orange-600'>Job Board </span> for
            Your Career or Hiring Needs
          </h1>
           <p className='pt-10 text-slate-700'>
            Easily Search and Explore Top-rated Job </p>
            <p className='text-slate-700'> Boards Tailored to Every Industry Whether </p>
          <p className='text-slate-700'>You are Hiring or Searching for your Next <br /> Big Opportunity</p>
          </div>

            {/*Desktop view*/}
          <div className='hidden lg:flex flex-col'>
            <h1 className='text-4xl font-bold tracking-tighter '>
             Discover the Perfect <span className='text-orange-600'>Job Board </span> for
            </h1>
          <h1 className='lg:text-4xl text-3xl pt-5 font-bold tracking-tighter'> Your Career or Hiring Needs</h1>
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
          <p className='text-slate-700 lg:mb-8 mb-10 lg:text-base md:text-2xl'>
            Post Your Job Vacancies and Connect with Qualified Employees
          </p>
             <Link to="/Addjob" className=" w-4/5 lg:w-1/5 md:w-3/5 inline-block bg-white text-2xl md:text-3xl
              lg:text-base font-semibold hover:text-lg border border-stone-200 px-16 py-3 md:py-4 lg:py-2
              shadow-lg transition duration-300 ease-in-out">
              Add Job
            </Link>
        </div>

      </div>

    </>
  )
}

export default PostJob
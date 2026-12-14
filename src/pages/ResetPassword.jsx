import React from 'react'
import AuthNaviBar from '../components/AuthNavBar'

const ResetPassword = () => {
  return (
  <>
     <AuthNaviBar />
     <div className='mx-auto bg-slate-500 rounded-lg shadow-2xl relative mx-6 sm:w-full md:w-5/6 lg:w-2/5 mt-20'>
        <form className='space-y-7 px-5 py-10 bg-white w-full text-stone-600'>
          <p className='text-4xl md:text-6xl lg:text-4xl font-bold font-bold text-center mt-8'>Password Reset</p>
          <p className='text-base md:text-2xl lg:text-base'>
              Forgot your password? Enter your E-mail address below. 
              we will send an email to help  you reset it.
          </p>
         <div>
              <label className='block lg:text-lg sm:text-lg md:text-3xl font-medium '> E-mail*</label>
              <input className='w-full lg:p-3 md:p-6 p-3 border border-stone-300 shadow-xl bg-white 
                        rounded-md focus:outline-none focus:ring-2 lg:text-sm sm:text-sm md:text-3xl'
                type='email'
                name='email'
                id='email' 
                
                placeholder='E-mail address'
           />
         </div>

         <div className=''>
           <button
               type='submit' className=' text-white hover:text-indigo-900 font-bold bg-green-600 hover:bg-white
                cursor-pointer border-white px-8 lg:px-8 md:px-8 py-3 lg:py-3 md:py-6 mt-2 mb-2
                text-sm lg:text-sm md:text-2xl' >
               Reset My Password
          </button>
     </div>
    </form> 
  </div>  
</>
  )
}

export default ResetPassword
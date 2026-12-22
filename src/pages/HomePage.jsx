import React from 'react'
import { Link } from 'react-router-dom' 
import FindJob from '../components/FindJob'
import JobPage from './JobPage'
import PostJob from '../components/PostJob'
import NaviBar from '../components/NaviBar'
import Foot from '../components/Foot'
 



const HomePage = () => {
  return (
    
<>  
  <NaviBar />
  
  <main className="w-full min-h-screen bg-amber-50 pt-16 rounded-t-xl"> 
    <div className=" md:h-40 lg:h-18 bg-gradient-to-b from-orange-400 to-orange-600 py-6 md:py-12 lg:py-6 px-6 md:px-8 sm:px-12 text-center 
          mx-auto shadow-xl text-white font-bold md:font-medium md:text-2xl lg:text-base mt-4 md:mt-8 ">
           <p> Connecting With Qualified Employees And Job Search Made Easy  </p>
    </div>
    
    <PostJob />

    <div className="bg-gradient-to-b from-orange-400 to-orange-600 py-6 md:py-6 px-6 sm:px-12 text-center
        mx-auto shadow-xl text-white font-bold md:text-2xl lg:text-base  mt-8 md:mt-90 lg:mt-6  ">
           <p>Unlock Your Professional Potential</p>
    </div>

    <FindJob />
           
    <div className="bg-gradient-to-b from-orange-400 to-orange-600 text-black py-6 md:py-6 px-6 sm:px-12
        text-center mx-auto shadow-2xl text-white font-bold md:text-2xl lg:text-base mt-8 md:mt-90 lg:mt-6">
          <p>Find A Job That Suits Your Interest And Skills</p>
    </div>
        {/* Embedded Jobs Feed */}
    <JobPage isHome={true} />

    <div className="mb-12 mt-2 text-center px-4">
     <Link
    to="/jobpage"
    className="inline-block w-full sm:w-3/4 md:w-3/5 lg:w-1/7 py-3 md:py-5 lg:py-2 px-4 md:px-3 
    text-white rounded-lg bg-orange-700 hover:bg-orange-900 transition text-xl md:text-3xl lg:text-base
     font-bold shadow-sm"
     >
    Browse More Jobs
  </Link>
</div>

    <Foot />   
  </main>
</>    
  )
}

export default HomePage

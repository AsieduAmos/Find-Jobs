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
  <main className="w-full min-h-screen bg-amber-50 pt-16 "> 
    <PostJob />
    <FindJob />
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

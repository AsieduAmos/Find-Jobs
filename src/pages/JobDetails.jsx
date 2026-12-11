import React, {useState, useEffect} from 'react'
import { useLoaderData, Link, useNavigate} from 'react-router-dom'
import { FaArrowLeft, FaMapMarker } from 'react-icons/fa'
import { doc, getDoc } from 'firebase/firestore'
import {getAuth, onAuthStateChanged} from 'firebase/auth'
import { database } from '../config/firebase'
import Foot from '../components/Foot'
import NaviBar from '../components/NaviBar'



const JobDetails = () => {
  const jobDetails = useLoaderData()
  const navigate = useNavigate()
  const auth = getAuth()


  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [showAuthPopup, setShowAuthPopup] = useState(false)
  

   //check if the user is authenticated
   useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        if (currentUser) {
          setUser(currentUser)
          setShowAuthPopup(false) // Hide the popup if the user is logged in
        } else {
          setUser(null)
           //show the popup to inform the user they need to log in
          setShowAuthPopup(true)
        }
       
        setCheckingAuth(false)
      })
    
    return () => unsubscribe()
  }, [auth])

  const handleLoginRedirect = () => {
    navigate('/login', { replace: true })
  }

  // Show a loading state while checking authentication
  if (checkingAuth) {
    return 
    <div className="text-center mt-20 text-gray-600">Loading...</div>
  }


  return (
 
<>  
    <NaviBar />

  {/* Login Required Popup Modal */}
      {showAuthPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-sm px-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 text-center border border-gray-100">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-orange-100 mb-4">
              <span className="text-orange-600 text-xl font-bold">!</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Not Logged In
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Sorry, Please log in to see job details and apply.
            </p>
            <button
              onClick={handleLoginRedirect}
              className="w-full bg-orange-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-orange-700 
              transition duration-200 text-sm"
            >
              Go to Login Page
            </button>
          </div>
        </div>
      )}


    <div className="bg-indigo-50 min-h-screen pt-20">

      {/* Back Navigation Bar */}
      <nav className="fixed top-16 w-full left-0 z-50 bg-stone-100 text-orange-600 py-4 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/jobpage"
            className="inline-flex items-center text-sm md:text-xl lg:text-sm font-bold hover:text-orange-700 transition-colors"
          >
            <FaArrowLeft className="mr-2 " />
            Back to Browse Jobs
          </Link>
        </div>
      </nav>

      {/* Main Layout Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-10">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

          {/* Main Content Area */}
          <main className="lg:col-span-2 space-y-6">

            {/* Header Card */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center md:text-left">

              <span className="inline-block bg-indigo-50 text-indigo-700 text-sm md:text-lg lg:text-sm font-semibold px-3 py-1 
                  rounded-full mb-3">
                {jobDetails?.type || 'Job'}
              </span>

              <h1 className="text-xl md:text-3xl lg:text-xl text-black font-bold mb-4">
                {jobDetails?.title || 'Job Title'}
              </h1>

              <div className="flex items-center justify-center md:justify-start text-gray-600 font-medium">
                <FaMapMarker className="text-red-600 mr-2 text-sm md:text-xl lg:text-sm flex-shrink-0" />

                <p className="text-red-600 text-sm md:text-xl lg:text-sm ">
                  {jobDetails?.location || 'Location not specified'}
                </p>
              </div>
            </div>

            {/* Description & Salary Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">

              <h3 className="text-xl md:text-3xl lg:text-xl text-black font-bold mb-4">
                Job Description
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6 whitespace-pre-line text-base md:text-xl lg:text-base ">
                {jobDetails?.description || 'No description available.'}
              </p>

              <h3 className="text-xl md:text-3xl lg:text-xl text-black font-bold mb-2">
                Salary Range
              </h3>

              <p className="text-orange-500 font-semibold text-sm md:text-xl lg:text-sm ">
                {jobDetails?.salary || 'Salary not specified'}
              </p>

            </div>
          </main>

          {/* Sidebar Area */}
          <aside className="space-y-6">

            {/* Company Info Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">

              <h3 className=" text-center text-xl md:text-3xl lg:text-xl text-orange-600 font-bold mb-4  pb-2">
              COMPANY NAME
              </h3>
              {/*<h2 className='text-lg md:text-2xl lg:text-lg font-bold text-gray-400 mb-2'>
                COMPANY NAME
              </h2>
              */}
              <h4 className="text-center text-lg md:text-2xl lg:text-lg  text-black font-medium mb-2">
                {jobDetails?.company?.name || 'Company name not available'}
              </h4>

              {/*<div className="space-y-3 pt-2">
                <div>
                  <h5 className="text-lg md:text-2xl lg:text-lg font-bold uppercase tracking-wider text-gray-400">
                    Contact Email
                  </h5>

                  <p className="mt-1 bg-slate-50 border border-slate-200 text-gray-700 break-all font-semibold rounded p-2 
                     text-lg md:text-2xl lg:text-lg ">
                    {jobDetails?.company?.email || 'Email not available'}
                  </p>
                </div>
              </div> */} 
            </div>
            
             <Link
                  to={`mailto:${jobDetails?.company?.email}`}
                  className="block w-full bg-blue-700 hover:bg-blue-950 text-white text-center font-bold py-2.5 px-4 
                  rounded-lg transition duration-200 shadow-sm text-base md:text-2xl lg:text-base mt-18"
                >
                  APPLY NOW
             </Link>
            {/* Admin Management Card */}
            {/*
              <div className="bg-white p-6 rounded-lg shadow-md">

              <h3 className="text-xl md:text-3xl lg:text-xl text-orange-600 font-bold mb-4 text-center">
                Manage Job
              </h3>

              <div className="space-y-3">

                
                <Link
                  to={`/addjob/edit/${jobDetails?.id}`}
                  className="block w-full bg-gray-800 hover:bg-gray-900 text-white text-center font-bold py-2.5 px-4 
                  rounded-lg transition duration-200 shadow-sm text-base md:text-2xl lg:text-base"
                >
                  Edit Job
                </Link>

               
                <button
                  type="button"
                  className="block w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 px-4
                   rounded-lg transition duration-200 shadow-sm text-base md:text-2xl lg:text-base"
                >
                  Delete Job
                </button>

              </div>
            </div>
            */}
          </aside>

        </div>

      </div>
    </div>
    <Foot />

</>

  )
}


/*
  Loader

  Gets a single job from the Firestore JobDetails collection
  using the ID from the URL.
*/
const jobLoader = async ({ params }) => {
  try {
    if (!params.id) {
      throw new Error('Job ID is missing from the URL')
    }

    // Reference the specific document
    const jobRef = doc(database, 'JobDetails', params.id)

    // Get the document
    const jobSnapshot = await getDoc(jobRef)

    // Check if the document exists
    if (!jobSnapshot.exists()) {
      throw new Error('Job not found')
    }

    // Return the job data together with the document ID
    return {
      id: jobSnapshot.id,
      ...jobSnapshot.data(),
    }

  } catch (error) {
    console.error('Error loading job details:', error)
    throw error
  }
}

export { JobDetails as default, jobLoader }

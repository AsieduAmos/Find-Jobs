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


    <div className="bg-amber-50 min-h-screen pt-20">

      {/* Back Navigation Bar */}
      <nav className="fixed top-16 w-full left-0 z-50 bg-amber-100 text-orange-600 py-4 shadow-md ">
        <div className="max-w-7xl mx-auto ">
          <Link
            to="/jobpage"
            className="inline-flex items-center text-sm md:text-xl lg:text-base hover:text-lg font-bold  transition-colors"
          >
            <FaArrowLeft className="mr-2 ml-6 " />
            Back to Browse Jobs
          </Link>
        </div>
      </nav>

      {/* Main Layout Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-4 lg:px-80 mt-26 text-center">
          {/* Main Content Area */}
          <main className="lg:col-span-2 space-y-6">
              
              <h1 className="text-3xl md:text-3xl lg:text-xl text-black font-bold mb-8">
                {jobDetails?.title || 'Job Title'}
              </h1>

              <p className="text-slate-700 leading-relaxed mb-8 whitespace-pre-line text-lg md:text-xl lg:text-base ">
                {jobDetails?.description || 'No description available.'}
              </p>

              <div className='flex lg:gap-16 gap-12 text-sm md:text-lg lg:text-sm font-semibold'>

                <div className=" lg:ml-30 ml-13 text-red-600 flex items-center gap-1 font-medium  truncate">
                   <FaMapMarker className=" flex-shrink-0 text-xs" />
                   <p >
                     {jobDetails?.location || 'Location not specified'}
                   </p>
                </div>

                <span className="  text-orange-600  ">
                {jobDetails?.type || 'Job'}
              </span>

              <p className="lg:flex hidden text-orange-500 font-semibold text-sm md:text-xl lg:text-sm ">
                {jobDetails?.salary || 'Salary not specified'}/month
              </p>
              
             </div>

              <p className="lg:hidden text-orange-500 font-semibold text-sm md:text-xl lg:text-sm ">
                {jobDetails?.salary || 'Salary not specified'}/month
              </p>

              <h3 className=" text-center text-xl md:text-3xl lg:text-xl text-orange-600 font-bold mb-2 mt-10">
              Company Name
              </h3>
    
              <h4 className="text-center text-lg md:text-2xl lg:text-lg  text-slate-700 font-medium mb-12">
                {jobDetails?.company?.name || 'Company name not available'}
              </h4>

                <Link
                  to={`mailto:${jobDetails?.company?.email}`}
                  className="inline-block w-4/5 lg:w-2/5 md:w-3/5 py-3 md:py-5 lg:py-3 px-10 md:px-3 bg-black text-white 
                  transition text-xl md:text-3xl lg:text-base hover:text-lg font-semibold shadow-sm"
                >
                  APPLY NOW
             </Link>

         </main>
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

import React, { useState, useEffect } from 'react'
import { FaMapMarker } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { database } from '../config/firebase'
import { collection, getDocs } from 'firebase/firestore'
import NaviBar from '../components/NaviBar'
import Foot from '../components/Foot'


const JobPage = ({ isHome = false }) => {
  const [jobDetails, setJobDetails] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getJobDetails = async () => {
      try {
        const jobDetailsCollectionRef = collection(database, 'JobDetails')
        const data = await getDocs(jobDetailsCollectionRef)

        const filteredData = data.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }))

        // If this is the home page, only show 3 jobs
        setJobDetails(isHome ? filteredData.slice(0, 10) : filteredData)
      } catch (error) {
        console.error('Error fetching job details:', error)
      } finally {
        setLoading(false)
      }
    }

    getJobDetails()
  }, [isHome])

  return (
<>
  <NaviBar />
    <section className="pt-10 bg-amber-50 ">
      {/* Dynamic Heading Section */}
      <div className="mb-4 mt-6">
        <h2 className="font-bold text-3xl md:text-5xl lg:text-3xl text-center text-orange-600 pt-10 pb-6 px-4 max-w-7xl 
           mx-auto">
          {isHome ? 'Recent Jobs ' : 'Browse Jobs'}
        </h2>
      </div>

      {/* Outer Layout Wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-14">
        {loading ? (
          <div className="text-center py-20 text-gray-600 font-medium text-lg animate-pulse">
            Loading jobs...
          </div>
        ) : jobDetails.length === 0 ? (
          <div className="text-center py-20 text-gray-600 font-medium text-lg">
            No jobs available.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {jobDetails.map((jobDetail) => (
              <div
                key={jobDetail.id}
                className="flex flex-col justify-between p-6 rounded-xl shadow-md bg-white border border-gray-100 hover:shadow-lg 
                  transition duration-200"
              >
                {/* Main Card Content */}
                <div>
                  <h3 className="text-xl md:text-2xl lg:text-xl text-center mb-2 font-bold leading-snug">
                      {jobDetail.title || 'Untitled Job'}
                  </h3>

                  <p className="mb-4 text-base md:text-xl lg:text-base text-slate-700 font-normal leading-relaxed">
                    {jobDetail.description
                      ? `${jobDetail.description.slice(0, 70)}...`
                      : 'No description available'}
                  </p>

                  <div className="flex lg:gap-30 md:pag-10 gap-20 pt-2 ">
                    <span className="inline-block text-orange-600 text-base md:text-lg lg:text-xs 
                    px-2.5 md:px-3 lg:px-2.5 py-1 md:py-2 lg:py-1 rounded-xl font-medium whitespace-nowrap">
                      {jobDetail.type || 'Full Time'}
                    </span>
                    <span className="font-semibold lg:text-xs text-base text-orange-600">
                      {jobDetail.salary || 'Salary not specified'}
                    </span>
                  </div>

                </div>
               

                {/* Card Footer Details */}
                <div className="mt-2 border-t border-gray-100 pt-4">

                  <div className="flex justify-between items-center text-base md:text-lg lg:text-sm mb-4">
                    <div className="text-red-600 flex items-center gap-1 font-medium max-w-[150px] truncate">
                      <FaMapMarker className="flex-shrink-0 text-xs" />

                      <span
                        className="truncate"
                        title={jobDetail.location || 'Location not specified'}
                      >
                        {jobDetail.location || 'Location not specified'}
                      </span>
                    </div>
                     <Link
                    to={`/jobpage/${jobDetail.id}`}
                    className="block w-2/6 hover:w-3/6 text-center text-white py-2 px-4 rounded-lg bg-orange-600 hover:lg:text-base 
                    transition text-sm md:text-lg lg:text-sm font-bold shadow-sm"
                  >
                    Read More
                  </Link>
                  </div>
                
                 
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
    </section>
    {!isHome && <Foot />}
    
</>
  )
}

export default JobPage

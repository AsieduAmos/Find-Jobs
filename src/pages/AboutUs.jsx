import React from 'react'
import NaviBar from '../components/NaviBar'
import Foot from '../components/Foot'

const AboutUs = () => {
  return (
    <>
     <div className='bg-amber-50'>
        <NaviBar />
     <div className='lg:px-66 px-8 mb-12'>
        <h1 className='pt-30 text-black text-2xl font-semibold pb-4 tracking-tighter '>About Us</h1>
        <p className='text-slate-700'>
            FINDJOB is a specialized job board website where people can find jobs that best 
        fit their profession specifically within his or her municipal or district and also 
        company or job owners can also list available job vacancies to find a perfect employee. <br /> <br />
         It is a specialized job board platform designed to connect local talent with nearby 
       opportunities. 
       The platform allows job seekers to find employment tailored to their profession 
       specifically within their municipality or district. <br />Concurrently, companies and employers
       can list job vacancies to scout and hire the perfect local employees <br /><br />

       FINDJOB is the ultimate career and hiring powerhouse built to connect ambitious talent 
       with top-tier employers in record time—giving job seekers a sleek, effortless job board 
       to discover their next big break while empowering businesses with a streamlined dashboard 
       to publish vacancies and hire standout candidates in just a few clicks. <br /><br />

       FINDJOB narrow down vacancies by role, location, or job type so you only spend time on
        opportunities that actually fit your goals. <br />
       There is Zero-Stress Application Flow: Move smoothly from finding a role to taking the
        next step in your career without jumping through endless hoops. <br />

        FINDJOB helps publish vacancies in Minutes: Use a dedicated, intuitive employer dashboard
         to create, edit, and post new job openings in just a few clicks. <br /><br />

         <span className='font-semibold'>Our aim is to Connect Job Seekers and Employers Fast</span>
        </p>


     </div>
     <Foot />
     </div>

    </>
  )
}

export default AboutUs
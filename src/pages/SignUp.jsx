import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthNaviBar from '../components/AuthNavBar'
import {auth, googleProvider} from '../config/firebase'
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth'

const SignUp = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    // Initialize the navigate function from react-router-dom
    const navigate = useNavigate();

   const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');

    // checking if passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return; // Stop further execution if passwords don't match
    }

    try {
      await createUserWithEmailAndPassword(auth,  email,  password,);
       // Navigate to the login page after successful sign-up
      navigate('/login');
      // Handle successful sign-up
    } catch (error) {
      // Handle sign-up errors
      console.error('Error signing up:', error);
    }
  };

  const continueWithGoogle = async (e) => {
    e.preventDefault();
    try {
      await signInWithPopup(auth, googleProvider);
      // Navigate to the add job page after successful sign-in
      navigate('/');
      // Handle successful sign-in
    } catch (error) {
      setError('err.message');
      // Handle sign-up errors
      console.error('Error signing up:', error);
    }
  };

  

  return (
   
<>
<div className='bg-amber-50'>
    <AuthNaviBar />
 
    <div className='mx-auto relative mx-6 sm:w-full md:w-4/5 lg:w-2/5
         sm:mt-10 md:mt-30 lg:mt-10 lg:mb-30 md:mb-20 sm:mb-10'>
      <form onSubmit={handleSignUp}
          className='space-y-6 px-5 py-12 w-full text-slate-700'>
           
        <div className='text-center mb-10'>
           <p className='text-4xl md:text-6xl lg:text-4xl font-bold mt-6 text-black'>
              Sign Up
           </p>
           <p className=' text-base md:text-3xl lg:text-base '>
              Fields marked (*) are mandatory
           </p>
        </div>

            

        <div className='grid lg:grid-cols-2 sm:grid-cols-2 md:grid-cols-1 gap-4'>
          <div>
            <label className='block mb-2 lg:text-lg sm:text-lg md:text-3xl font-medium'>
            Username*
           </label>
           <input onChange={(e) => setUsername(e.target.value)}
                className='w-full lg:p-3 md:p-6 p-3 lg:text-sm sm:text-sm md:text-3xl bg-white rounded-md shadow-2xl'
                 type='text'
                 name='username'
                 id='username' 
                 required
                 placeholder='Username'
           />
          </div>
            
          <div>
           <label className='block mb-2 lg:text-lg sm:text-lg md:text-3xl font-medium'>
            Email
           </label>
           <input onChange={(e) => setEmail(e.target.value)}
                className='w-full lg:p-3 md:p-6 p-3 lg:text-sm sm:text-sm md:text-3xl bg-white rounded-md shadow-2xl'
                 type='email'
                 name='email'
                 id='email' 
                 required
                 placeholder='Email '
            />
          </div>
        </div>

       <div className='grid lg:grid-cols-2 sm:grid-cols-2 md:grid-cols-1 gap-4'>
         <div>
          <label className='block mb-2 lg:text-lg sm:text-lg md:text-3xl font-medium'>
            Password*
          </label>
          <input onChange={(e) => setPassword(e.target.value)}
                className='w-full lg:p-3 md:p-6 p-3 lg:text-sm sm:text-sm md:text-3xl bg-white rounded-md shadow-2xl  '
                type='password'
                name='Password'
                id='Password' 
                required
                 placeholder='Password'
            />
         </div>

         <div>
          <label className='block mb-2 lg:text-lg sm:text-lg md:text-3xl font-medium'>
            Re-enter Password*
          </label>
          <input onChange={(e) => setConfirmPassword(e.target.value)}
                className='w-full lg:p-3 md:p-6 p-3 lg:text-sm sm:text-sm md:text-3xl bg-white rounded-md shadow-2xl  '
                type='password'
                name='ConfirmPassword'
                id='ConfirmPassword' 
                required
                 placeholder='Password'
            />
         </div>
       </div>  

       <div className=' items-center'>
           <button
               type='submit' className=' bg-white hover:shadow-xl cursor-pointer text-sm lg:text-sm md:text-2xl
               border border-stone-200 px-8 lg:px-8 md:px-14 py-3 lg:py-3 md:py-6 mt-4 lg:ml-50 ml-30 md:ml-50
               hover:text-base font-semibold text-black' 
               onClick={handleSignUp}>
               CREATE
           </button>

       </div>
           <h2 className='lg:ml-60 ml-40 md:ml-70 text-lg lg:text-lg md:text-3xl text-black'>OR</h2>
        <div>
            <button 
            className='text-black hover:text-xl hover:text-red-500 text-lg lg:text-lg md:text-3xl bg-white cursor-pointer 
                 lg:ml-30 ml-5 md:ml-20 border-white px-14 py-3 mt-4 lg:py-3 md:py-6 mb-2 border rounded-md border border-stone-200'
               onClick={continueWithGoogle}>
              Continue with Google
           
            </button>
        </div>
   </form> 
 </div>
 </div>
</>
  )
}

export default SignUp
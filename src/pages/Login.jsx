
import React, {useState}from 'react'
import { Link, useNavigate, useLocation} from 'react-router-dom'
import {auth, googleProvider} from '../config/firebase'
import { signInWithEmailAndPassword, signInWithPopup} from 'firebase/auth'
import AuthNaviBar from '../components/AuthNavBar'




const Login = () => {

   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [error, setError] = useState('');
   const [loading, setLoading] = useState(false);


   const navigate = useNavigate();
   const location = useLocation();

   //Check if a previous location was explicitly passed in React Router state
   const from = location.state?.from;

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

   const handleLogin = async (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);

      try {
         //authenticate the user with Firebase
         await signInWithEmailAndPassword(auth, email, password);

         if (from) {
            // 1. Go to the exact route passed in location.state
            navigate(from, { replace: true });
          } 
       else {
        // 3. Default fallback if they opened /login directly in a new tab
        navigate('/addjob', { replace: true });
      }
          
         } catch (err) {
         setError('Invalid email or password. Please try again.');
      } finally {
         setLoading(false);
      }  
   };  



    return (
< >
<div className='bg-amber-50'>
   <AuthNaviBar />
 
    <div className='mx-auto relative mx-6 sm:w-full shadow-lg
             md:w-4/5 lg:w-2/5 sm:mt-10 md:mt-30 lg:mt-10 lg:mb-30 md:mb-20 sm:mb-10'>
         <form onSubmit={handleLogin}
            className='space-y-6 px-5 py-12 w-full text-slate-700'>
           <div className='text-center mb-10'> 
            <p className='text-4xl md:text-6xl lg:text-4xl font-bold text-black mt-6 '>
              Sign In
            </p>
            

             <div className='text-slate-700 text-base md:text-3xl lg:text-base mt-2 '>If you have not created an account yet, then please{' '}
             <Link to='/SignUp' className='hover:underline text-red-600 '
            > sing up</Link>{' '} first
             </div>
            </div> 
            

             {error && (
               <div className=' p-3 text-sm text-red-600 text-center font-medium mt-4'>
                {error}  
               </div>
             )}
            
        <div>
           <label className='block mb-2 lg:text-lg sm:text-lg md:text-3xl font-medium' htmlFor='email'>
            Login:</label>
           <input className='w-full lg:p-3 md:p-6 p-3 lg:text-sm sm:text-sm md:text-3xl bg-white rounded-md shadow-2xl'
                 type='email'
                 name='email'
                 id='email' 
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 required
                 placeholder='Email address'
           />
        </div>

        <div>
          <label className='block mb-2 lg:text-lg sm:text-lg md:text-3xl font-medium ' htmlFor='password'>
            Password:</label>
          <input className='w-full lg:p-3 md:p-6 p-3 lg:text-sm sm:text-sm md:text-3xl bg-white rounded-md shadow-2xl  '
                type='password'
                name='Password'
                id='Password' 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                 placeholder='Password'
            />
         </div>

          <div className='flex flex-col sm:flex-row justify-center gap-6 items-center'>
           <button
               type='submit'
               disabled={loading}
               className=' text-black bg-white hover:shadow-xl cursor-pointer text-sm lg:text-sm md:text-2xl
              border border-stone-200 px-8 lg:px-8 md:px-8 py-3 lg:py-3 md:py-6 mt-4 mb-2 font-semibold hover:text-base' >
               {loading ? 'Signing in...' : 'SIGN IN'}
               
           </button>

         <div className='text-white bg-black hover:shadow-xl cursor-pointer text-sm lg:text-sm md:text-2xl
               hover:text-base px-8 lg:px-8 md:px-8 py-3 lg:py-3 md:py-6 mt-4 mb-2 '>
             <Link to='/resetpassword'
            > FORGOT PASSWORD?
            </Link> 
         </div>

           </div>
            <div>
                <h2 className='lg:ml-60 ml-40 md:ml-60 text-lg lg:text-lg md:text-3xl'>OR</h2>
            <button 
            className='text-stone-600 hover:text-red-500 text-lg lg:text-lg md:text-3xl bg-white 
            hover:bg-stone-200 cursor-pointer lg:ml-30 ml-5 md:ml-20 border-white px-14 py-3 lg:py-3 md:py-6 mt-6 mb-2 border rounded-md '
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

export default Login
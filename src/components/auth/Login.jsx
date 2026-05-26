import React, { useState } from 'react'
 

 const Login = ({ onLogin }) => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    onLogin(email, password)
    setEmail('')
    setPassword('')
  }

  return(

  <div className='flex items-center justify-center h-screen w-screen bg-black'>
  <div className="border-2 border-pink-300 p-20 rounded-xl">

<form 
onSubmit={(e)=>{
submitHandler(e)
}}
className='flex flex-col items-center justify-center '>

  <input
  value={email}
  onChange={(e)=>{
    console.log(e.target.value)
    setEmail(e.target.value)
  }}
  required className='border-2 border-emerald-400  rounded-full py-4 px-3 text-xl text-white outline-none bg-transparent ' type='email'placeholder='Enter Your Email' ></input>

  <input value={password}
    onChange={(e) => {
      setPassword(e.target.value)
    }}
    required className='border-2 border-emerald-400  rounded-full mt-4 py-4 px-3 text-xl text-white outline-none bg-transparent' type='password' placeholder='Enter your Password' />

  <button type='submit' className='border-none mt-5 bg-emerald-400  rounded-full  py-4 px-3 text-xl text-black outline-none'> Log In </button>
</form>

  </div>

  </div>

)

 }

 export default Login
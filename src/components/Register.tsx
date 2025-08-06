import axios from 'axios';
import React, { useState } from 'react'
import {BASE_URL} from '../constants/config'
import { useNavigate } from 'react-router-dom';

const Register = () => {

  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const navigate  = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = {
      name:{
        firstName:firstName,
        lastName:lastName,

      },
      email:email,
      password:password
    }
    try {
      const res = await axios.post(`${BASE_URL}/signup`,user,{
        withCredentials:true,
      });
     console.log(res.data)
      navigate('/profile')
    } catch (error) {
      console.log("Registration error:", error.response?.data || error.message);
    }
   
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFD6B4] px-4">
      <div className="flex flex-col md:flex-row w-full max-w-6xl shadow-2xl rounded-3xl overflow-hidden bg-[#FFD6B4]">

        {/* Login Form Section */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="bg-white/30 backdrop-blur-md rounded-2xl p-8 w-full max-w-md shadow-lg border border-white/20">
            <p className="text-sm text-[#F25019] font-semibold">Your logo</p>
            <h1 className="text-3xl font-bold text-[#333333] mb-6">Register</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="firstName" className="text-[#333] text-sm">firstName</label>
                <input
                  type="firstName"
                  id="firstName"
                  placeholder='FirstName'
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-4 py-2 rounded-md border border-gray-300 mt-1 focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="text-[#333] text-sm">lastName</label>
                <input
                  type="lastName"
                  id="lastName"
                  placeholder='LastName'
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-4 py-2 rounded-md border border-gray-300 mt-1 focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-[#333] text-sm">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  placeholder='example@gmail.com'
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 rounded-md border border-gray-300 mt-1 focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>

              <div>
                <label htmlFor="password" className="text-[#333] text-sm">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 rounded-md border border-gray-300 mt-1 focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>

              <button
                type='submit'
                className="bg-[#F25019] text-white py-2 rounded-md hover:bg-orange-600 transition font-semibold"
              >
                Register
              </button>

              <div className="text-center text-sm text-[#333] mt-2">Or Continue With</div>
              <p className="text-center text-sm text-[#333] mt-4">
                Already have an account {" "}
                <span className="text-orange-600 font-semibold cursor-pointer hover:underline">
                  Login here
                </span>
              </p>
            </form>
          </div>
        </div>

        {/* Cartoon Image Section */}
        <div className="hidden md:flex flex-1 items-center justify-center p-6">
          <img src='src\assets\images\cartoon.png' alt="Cartoon character" className="w-[80%] max-w-md object-contain" />
        </div>
      </div>
    </div>
  )
}

export default Register

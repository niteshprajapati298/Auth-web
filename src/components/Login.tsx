import axios from "axios";
import { useState } from "react";
import {BASE_URL}  from "../constants/config"
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userData = {
      email:email,
      password:password,
    }
    try {
      const res = await axios.post(`${BASE_URL}/login`,userData,{
        withCredentials:true,
      })
      console.log(res.data);
      navigate('/profile');
      
    } catch (error) {
      console.log("Error In Login",error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFD6B4] px-4">
      <div className="flex flex-col md:flex-row w-full max-w-6xl shadow-2xl rounded-3xl overflow-hidden bg-[#FFD6B4]">
        
        {/* Login Form Section */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="bg-white/30 backdrop-blur-md rounded-2xl p-8 w-full max-w-md shadow-lg border border-white/20">
            <p className="text-sm text-[#F25019] font-semibold">Your logo</p>
            <h1 className="text-3xl font-bold text-[#333333] mb-6">Login</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="email" className="text-[#333] text-sm">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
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

              <div className="text-right text-sm text-orange-500 hover:underline cursor-pointer">
                Forgot Password?
              </div>

              <button
                type="submit"
                className="bg-[#F25019] text-white py-2 rounded-md hover:bg-orange-600 transition font-semibold"
              >
                Sign in
              </button>

              <div className="text-center text-sm text-[#333] mt-2">Or Continue With</div>
              <div className="flex justify-center gap-4 mt-2">
                <button type="button" className="bg-white p-2 rounded-full shadow-md">
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                </button>
                <button type="button" className="bg-white p-2 rounded-full shadow-md">
                  <img src="https://www.svgrepo.com/show/509913/github.svg" alt="GitHub" className="w-5 h-5" />
                </button>
                <button type="button" className="bg-white p-2 rounded-full shadow-md">
                  <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" className="w-5 h-5" />
                </button>
              </div>

              <p className="text-center text-sm text-[#333] mt-4">
                Don’t have an account yet?{" "}
                <span className="text-orange-600 font-semibold cursor-pointer hover:underline">
                  Register for free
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
  );
};

export default Login;

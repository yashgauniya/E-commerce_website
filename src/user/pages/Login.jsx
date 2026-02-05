import React, { useContext, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Layout from "../component/Layout";
import { getAuth, signInWithEmailAndPassword ,onAuthStateChanged} from "firebase/auth";
import firebaseAppConfig from "../../util/firebase.util";
import { My_Auth_context } from "../../context/Auth_context";
import { Link, useNavigate } from "react-router-dom";
const auth = getAuth(firebaseAppConfig);


function Login() {

  const navigate=useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [login_error,set_login_error]=useState("")
  const [loading,setloading]=useState(false)
  const {setuserdata,setisLogin,signInWithGoogle}=useContext(My_Auth_context);

  // 🔹 Handle input change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    set_login_error("")
  }

  // 🔹 Handle form submit
  async function login(e) {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }
     
      setloading(true)
    try {
         const userCredential=await signInWithEmailAndPassword(auth, form.email, form.password)
         const user = userCredential.user;
         setuserdata(()=>({email: user.email, uid: user.uid ,name:user.displayName}));
         setisLogin(()=>true);       
           navigate("/")
     
    } catch (error) {
       set_login_error('Invalid credentials or user not found')
      
    }
    finally{
      setloading(false)
    }
   
  }

  return (
   <Layout>
     <div className=" min-h-screen flex flex-col md:flex-row">
      {/* Left Image Section */}
      <div className="md:w-1/2 hidden md:block">
        <img
          src="/login_images/logo.jpg
          "
          alt="Login banner"
          className="w-full h-screen object-cover "
        />
      </div>

      {/* Right Form Section */}
      <div className=" md:w-1/2 w-full flex items-center justify-center bg-gray-50 p-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Welcome Back
          </h2>
          <p className="text-gray-500 text-center mb-6">
            Please log in to continue shopping
          </p>
           <div className="h-10 w-full text-white bg-red-500 text-lg flex items-center justify-center mb-5">
             <button onClick={signInWithGoogle} className="flex items-center gap-2">
              <img src="https://www.freepnglogos.com/uploads/google-logo-png/google-logo-png-webinar-optimizing-for-success-google-business-webinar-13.png" alt="" className="w-10 h-10" /> 
              <p className="font-semibold tracking-tight">Login With Google</p></button>
           </div>
          <form onSubmit={login} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 cursor-pointer text-gray-500 hover:text-indigo-600 transition-all"
                >
                  {showPassword ? (
                    <AiOutlineEyeInvisible size={22} />
                  ) : (
                    <AiOutlineEye size={22} />
                  )}
                </span>
              </div>
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="flex items-center justify-between text-sm text-gray-600">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-indigo-600" />
                Remember me
              </label>
              <Link to="/forgot-password"  className="text-indigo-600 hover:underline">
                Forgot Password?
              </Link>
            </div>

            {/* Submit Button */}
            
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-all duration-300"
            >
              {loading?<div className="bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 text-white flex justify-center py-1 "><p className="">Loading...</p></div>:<p>Login</p>}
            </button>
          </form>

        <div className={login_error?"bg-red-500 py-1 text-sm w-full mt-5":"hidden"}>
          <p className="text-center text-white">{login_error}</p>
        </div>

          {/* Signup Redirect */}
          <p className="text-center text-gray-500 text-sm mt-5">
            Don’t have an account?{" "}
            <a href="/signup" className="text-indigo-600 hover:underline">
              Create one
            </a>
          </p>
        </div>
      </div>
    </div>
   </Layout>
  );
}

export default Login;



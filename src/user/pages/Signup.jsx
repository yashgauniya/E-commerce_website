import React, { useContext, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Layout from "../component/Layout";
import firebaseAppConfig from "../../util/firebase.util";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { My_Auth_context } from "../../context/Auth_context";
const auth = getAuth(firebaseAppConfig);

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const {setuserdata,setisLogin,signInWithGoogle}=useContext(My_Auth_context);
  // 🔹 Handle input change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
    setSuccess(null);
  }

  // 🔹 Handle submit
  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("Please fill all fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    console.log("User Signed Up:", form);
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const user = userCredential.user;

      // ✅ User Profile Update - Add Display Name
      await updateProfile(user, {
        displayName: form.name,
        photoURL:"https://plus.unsplash.com/premium_photo-1671656349218-5218444643d8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
      });

      setSuccess("User created successfully ✅");
      console.log("Firebase User Info:", user);
      navigate("/");
    } catch (error) {
      console.error("Error creating user:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <div className="min-h-screen flex flex-col md:flex-row">
        {/* Left Side - Image */}
        <div className="md:w-1/2 hidden md:block">
          <img
            src="/signup_images/logo.jpg"
            alt="Signup banner"
            className="w-full h-screen object-cover"
          />
        </div>

        {/* Right Side - Signup Form */}
        <div className="md:w-1/2 w-full flex items-center justify-center bg-gray-50 p-8">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Create Account 🛍️
            </h2>
            <p className="text-gray-500 text-center mb-6">
              Join us and start your shopping journey
            </p>
            <div className="h-10 w-full text-white bg-red-500 text-lg flex items-center justify-center mb-5">
             <button onClick={signInWithGoogle} className="flex items-center gap-2">
              <img src="https://www.freepnglogos.com/uploads/google-logo-png/google-logo-png-webinar-optimizing-for-success-google-business-webinar-13.png" alt="" className="w-10 h-10" /> 
              <p className="font-semibold tracking-tight">Signup With Google</p></button>
           </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              {/* Email */}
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

        

              {/* Password */}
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

              {/* Confirm Password */}
              <div>
                <label className="block text-gray-700 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="••••••••"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                  <span
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-2.5 cursor-pointer text-gray-500 hover:text-indigo-600 transition-all"
                  >
                    {showConfirm ? (
                      <AiOutlineEyeInvisible size={22} />
                    ) : (
                      <AiOutlineEye size={22} />
                    )}
                  </span>
                </div>
              </div>

              {/* Signup Button */}
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-all duration-300"
              >
                {loading ? (
                  <div className="flex justify-center">
                    <p>Loading...</p>
                  </div>
                ) : (
                  <p>Signup</p>
                )}
              </button>

              {error && (
                <div className="text-white text-center bg-red-500 text-lg p-1 rounded-md">
                  <p>{error}</p>
                </div>
              )}
              {success && (
                <div className="text-white text-center bg-green-500 text-lg p-1 rounded-md">
                  <p>{success}</p>
                </div>
              )}
              
            </form>

            {/* Login Redirect */}
            <p className="text-center text-gray-500 text-sm mt-6">
              Already have an account?{" "}
              <a href="/login" className="text-indigo-600 hover:underline">
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Signup;

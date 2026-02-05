import React, { useState } from "react";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import firebaseAppConfig from "../../util/firebase.util";
import { useNavigate } from "react-router-dom";

function Forget() {
  const navigate = useNavigate();
  const auth = getAuth(firebaseAppConfig);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await sendPasswordResetEmail(auth, email);
      alert(" Password reset link has been sent to your email!");
      setEmail("");
      navigate("/login");
    } catch (error) {
      setError(" Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-blue-100">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-[90%] max-w-md">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">
          Forgot Password?
        </h2>
        

        {/* Form */}
        <form onSubmit={handleResetPassword} className="flex flex-col gap-5">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-600 text-sm text-center bg-red-100 py-1 rounded-md">
              {error}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg text-white font-semibold transition-all duration-300 ${
              loading
                ? "bg-indigo-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 shadow-md"
            }`}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

          {/* Back to Login */}
          <p className="text-sm text-center text-gray-500 mt-3">
            Remember your password?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-indigo-600 font-semibold cursor-pointer hover:underline"
            >
                Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Forget;

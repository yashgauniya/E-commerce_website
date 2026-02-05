import React, { useContext } from "react";
import { My_Auth_context } from "../../context/Auth_context";
import Layout from "../component/Layout";
import { MdLogout } from "react-icons/md";

function Profile() {
  const { userdata, logoutUser } = useContext(My_Auth_context);

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
        {/* 🔹 Page Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-10 border-b-4 border-indigo-600 pb-2">
           User Profile
        </h1>

        <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-4xl flex flex-col md:flex-row items-center md:items-start gap-10">
          
          {/* 🔹 Left Section - Profile Image */}
          <div className="flex flex-col items-center md:w-1/3">
            <div className="relative">
              <img
                src={
                  userdata?.photo ||
                  "https://plus.unsplash.com/premium_photo-1671656349218-5218444643d8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
                }
                alt="User Avatar"
                className="w-40 h-40 rounded-full shadow-lg object-cover"
              />
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-gray-800">
              {userdata?.name || "Anonymous User"}
            </h2>
            <p className="text-gray-500 text-sm mt-1">{userdata?.email}</p>

            {/* 🔹 Logout Button */}
            <button
              onClick={logoutUser}
              className="mt-6 flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-semibold transition-all duration-200"
            >
              <MdLogout className="text-xl" />
              Logout
            </button>
          </div>

          {/* 🔹 Right Section - Details */}
          <div className="md:w-2/3 w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-gray-100 shadow-inner">
              <h3 className="text-gray-600 text-sm mb-1 font-medium">
                Name
              </h3>
              <p className="text-gray-800 font-semibold">
                {userdata?.name || "N/A"}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-gray-100 shadow-inner">
              <h3 className="text-gray-600 text-sm mb-1 font-medium">
                Email Address
              </h3>
              <p className="text-gray-800 font-semibold">
                {userdata?.email || "N/A"}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-gray-100 shadow-inner">
              <h3 className="text-gray-600 text-sm mb-1 font-medium">
                Mobile Number
              </h3>
              <p className="text-gray-800 font-semibold">
                +91-8765493873
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-gray-100 shadow-inner">
              <h3 className="text-gray-600 text-sm mb-1 font-medium">
                Address
              </h3>
              <p className="text-gray-800 font-semibold">
                Delhi, India 🇮🇳
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-gray-100 shadow-inner col-span-full">
              <h3 className="text-gray-600 text-sm mb-1 font-medium">
                Joined On
              </h3>
              <p className="text-gray-800 font-semibold">
                {userdata?.metadata?.creationTime
                  ? new Date(userdata.metadata.creationTime).toLocaleString()
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Profile;

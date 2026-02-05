
import React, { createContext, useState, useEffect, useContext } from "react";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import firebaseAppConfig from "../util/firebase.util";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { Mycontext } from "./Cart_context";
import { useNavigate } from "react-router-dom";
const auth = getAuth(firebaseAppConfig);
const provider = new GoogleAuthProvider();
export const My_Auth_context = createContext();


function Auth_context({ children }) {
  const [userdata, setuserdata] = useState({});  // userdata
  const [isLogin, setisLogin] = useState(false); // isLogin
  const {clear_cart}=useContext(Mycontext)
  const navigate=useNavigate()


  // 🔹 Firebase se user state check (auto detect)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        
        setuserdata({ uid: user.uid, email: user.email ,name:user.displayName,photo:user.photoURL});
        setisLogin(true);
      } else {
        setuserdata({});
        setisLogin(false);
      }
    });
    return () => unsubscribe();
  }, []);


// ✅ Step 3: Function बनाओ login के लिए
const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    console.log("User Info:", result.user);
    setuserdata({ uid: result.user.uid, email: result.user.email ,name:result.user.displayName,photo:result.user.photoURL});
    setisLogin(true);
    navigate("/")
    
  } catch (error) {
    console.error("Google Sign-in Error:", error);
  }
};


  // 🔹 Logout function (Firebase + State)
  const logoutUser = async () => {
    await signOut(auth);
    setuserdata({});
    setisLogin(false);
    navigate("/")
     clear_cart();
  }
  return (
    <My_Auth_context.Provider
      value={{signInWithGoogle, userdata, setuserdata, isLogin, setisLogin, logoutUser }}
    >
      {children}
    </My_Auth_context.Provider>
  );
}

export default Auth_context;

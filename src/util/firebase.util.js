import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA1JUyR0USoEN6Y3P-ellSDvwtFsavhV8Q",
  authDomain: "yash47-e-commerce.firebaseapp.com",
  projectId: "yash47-e-commerce",
  storageBucket: "yash47-e-commerce.firebasestorage.app",
  messagingSenderId: "1048870121417",
  appId: "1:1048870121417:web:6c89229fd9d8746021c218",
  measurementId: "G-Y7L42WYXBR"
};

const firebaseAppConfig = initializeApp(firebaseConfig);



export default firebaseAppConfig;

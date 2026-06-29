// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import {getFirestore} from "firebase/firestore"
import App from "../App";


const firebaseConfig = {
  apiKey: "AIzaSyDtnadnaz7b3RljOc_MdH2wPaB0qXMQbnU",
  authDomain: "shophub-dc732.firebaseapp.com",
  databaseURL: "https://shophub-dc732-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "shophub-dc732",
  storageBucket: "shophub-dc732.firebasestorage.app",
  messagingSenderId: "657988909320",
  appId: "1:657988909320:web:476df890348337263cd4bd",
  measurementId: "G-QPKVDYC0C7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const fireDB = getFirestore(app)
const auth = getAuth(app)
export {fireDB,auth}
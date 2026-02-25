import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBQAsqyohXw-Y7qGJZhJyyF_25Y3MxsFNg",  
  authDomain: "linkedin-clone-5e521.firebaseapp.com",
  projectId: "linkedin-clone-5e521",
  storageBucket: "linkedin-clone-5e521.appspot.com",
  messagingSenderId: "640571502841",
  appId: "1:640571502841:web:ee75de40e25d05ecd0b228"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

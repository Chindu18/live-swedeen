// frontend/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCn_tHaQyoc-9DLXW8F0P73rfhhxrD9DRg",
  authDomain: "tamil-flim-sweden.firebaseapp.com",
  projectId: "tamil-flim-sweden",
  storageBucket: "tamil-flim-sweden.appspot.com",
  messagingSenderId: "353585396324",
  appId: "1:353585396324:web:35ba963fd06d449de0fd71",
  measurementId: "G-N5G62FL5BT"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

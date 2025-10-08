import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDgUYWsSdhxtDwrSO2mL1mkCkMd1J8IV1w",
  authDomain: "mail-box-client-ec18f.firebaseapp.com",
  databaseURL: "https://mail-box-client-ec18f-default-rtdb.firebaseio.com",
  projectId: "mail-box-client-ec18f",
  storageBucket: "mail-box-client-ec18f.firebasestorage.app",
  messagingSenderId: "74157633681",
  appId: "1:74157633681:web:c8744de463abca8eb18f30",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

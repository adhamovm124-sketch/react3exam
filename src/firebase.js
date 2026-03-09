import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDUQO2PrQi-i1ePcLTSgXmlDNMb9iwsw1k",
  authDomain: "test11-5b08a.firebaseapp.com",
  projectId: "test11-5b08a",
  storageBucket: "test11-5b08a.firebasestorage.app",
  messagingSenderId: "773831085889",
  appId: "1:773831085889:web:5b62374ef7fbbcb13a1bc0",
  measurementId: "G-XLGJNETXJ5"
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();








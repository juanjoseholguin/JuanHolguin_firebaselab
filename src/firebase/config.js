import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDwn1FNavNdAyOcqvoSBGgXC9LHIK4qDYA",
  authDomain: "juanholguin-firebaselab.firebaseapp.com",
  projectId: "juanholguin-firebaselab",
  storageBucket: "juanholguin-firebaselab.firebasestorage.app",
  messagingSenderId: "42465136230",
  appId: "1:42465136230:web:47230d375c9410dc68e7a7",
  measurementId: "G-10ZVYZQ641",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const analytics = getAnalytics(app);

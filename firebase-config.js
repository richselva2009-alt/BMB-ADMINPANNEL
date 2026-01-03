// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCNdh-Kw3zeymKUx-MF9vj5bPGP1Ut9IdY",
  authDomain: "bmb-vip.firebaseapp.com",
  databaseURL: "https://bmb-vip-default-rtdb.firebaseio.com",
  projectId: "bmb-vip",
  storageBucket: "bmb-vip.firebasestorage.app",
  messagingSenderId: "720478535514",
  appId: "1:720478535514:web:0501d43f0bb288c278fd63",
  measurementId: "G-NJL2JE7KLD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };
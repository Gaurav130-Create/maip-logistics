import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBioBpXkBxO3rxycrP6qZmAF4f0V1G-ddQ",
    authDomain: "maip-logistics-3d3fd.firebaseapp.com",
    projectId: "maip-logistics-3d3fd",
    storageBucket: "maip-logistics-3d3fd.firebasestorage.app",
    messagingSenderId: "334703375503",
    appId: "1:334703375503:web:7ce662ba889e106d762cfa",
    measurementId: "G-R3RR60BXMV"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

console.log("Firebase initialized successfully");
 import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {

  apiKey: "AIzaSyDRwN-inUL-Sj0hW1VOHWgU92--t05aOIk",

  authDomain: "aiot-solutions.firebaseapp.com",

  databaseURL: "https://aiot-solutions-default-rtdb.firebaseio.com",

  projectId: "aiot-solutions",

  storageBucket: "aiot-solutions.firebasestorage.app",

  messagingSenderId: "614160041220",

  appId: "1:614160041220:web:db713ff4e5bf206cb4fc51",

  measurementId: "G-GHFFW9C0SC"

};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

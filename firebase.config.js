import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
const firebaseConfig = {
  apiKey: "AIzaSyDLjdMc98UyYw_jVJIX2UzS9RUOZASZ8FE",
  authDomain: "todo-app-4aefa.firebaseapp.com",
  projectId: "todo-app-4aefa",
  storageBucket: "todo-app-4aefa.firebasestorage.app",
  messagingSenderId: "711762492946",
  appId: "1:711762492946:web:837d86ac823cee089022cb",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
export default db;

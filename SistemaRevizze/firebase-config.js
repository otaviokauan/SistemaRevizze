// Import Firebase modules
import firebase from "firebase/app"
import "firebase/firestore"
import "firebase/auth"

// Configuração do Firebase
const firebaseConfig = {
   apiKey: "AIzaSyCRGw13JJT431TCjGYrQRExMq0yVYw9TDI",
  authDomain: "sistemarevizze.firebaseapp.com",
  projectId: "sistemarevizze",
  storageBucket: "sistemarevizze.firebasestorage.app",
  messagingSenderId: "446538499221",
  appId: "1:446538499221:web:1fd4de73e95dc3b5ad479c",
  measurementId: "G-2SBC7E4CKN"
}

// Inicializar Firebase
firebase.initializeApp(firebaseConfig)

// Referências para uso global
const db = firebase.firestore()
const auth = firebase.auth()

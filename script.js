import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getDatabase,
  ref,
  onValue
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {

  apiKey: "AIzaSyBZO0fxM0uWtuwHgr9UMQyoUEVHG9dC6uA",

  authDomain: "ecopurifier-d8997.firebaseapp.com",

  databaseURL: "https://ecopurifier-d8997-default-rtdb.firebaseio.com",

  projectId: "ecopurifier-d8997",

  storageBucket: "ecopurifier-d8997.firebasestorage.app",

  messagingSenderId: "127438551663",

  appId: "1:127438551663:web:23805cc133e182477f2b9a",

  measurementId: "G-MVN644V9Z7"

};


const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

const entradaRef = ref(db, "sensores/entrada");
const saidaRef = ref(db, "sensores/saida");
const eficienciaRef = ref(db, "sensores/eficiencia");

onValue(entradaRef, (snapshot) => {

  document.getElementById("entrada")
    .innerText = snapshot.val();

});

onValue(saidaRef, (snapshot) => {

  document.getElementById("saida")
    .innerText = snapshot.val();

});

onValue(eficienciaRef, (snapshot) => {

  document.getElementById("eficiencia")
    .innerText = snapshot.val() + "%";

});
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
// Notice we changed the import for Firestore to use the persistence version
import { initializeFirestore, persistentLocalCache } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDjmCL47Jqd-C5k8Mbxd4MDpTkuSUiwCt8",
  authDomain: "smartduka-prototype.firebaseapp.com",
  projectId: "smartduka-prototype",
  storageBucket: "smartduka-prototype.firebasestorage.app",
  messagingSenderId: "838980720458",
  appId: "1:838980720458:web:4806ec5a5b060f45aa53b3",
  measurementId: "G-NN7E1JX8HL"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// THIS is the new line that enables offline mode
const db = initializeFirestore(app, {
  localCache: persistentLocalCache({})
});

export { app, analytics, auth, db };
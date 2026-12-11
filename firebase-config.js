// Firebase Console → Project settings → Your apps → Web app থেকে পাওয়া কনফিগ এখানে বসান।
// নিচের পুরো {...} অংশটা আপনার firebaseConfig দিয়ে বদলে দিন। (এটা গোপন চাবি নয়, নিরাপত্তা আসে firestore.rules থেকে।)
window.FB_CONFIG = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  projectId: "PASTE_PROJECT",
  storageBucket: "PASTE_PROJECT.firebasestorage.app",
  messagingSenderId: "PASTE",
  appId: "PASTE"
};

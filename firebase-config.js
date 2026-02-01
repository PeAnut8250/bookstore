// ============================================
// FIREBASE CONFIGURATION
// ============================================

const firebaseConfig = {
    apiKey: "AIzaSyBfg2BW0zwWw9YnNdopFSnQbJC3qPIW-so",
    authDomain: "the-book-store-502b9.firebaseapp.com",
    databaseURL: "https://the-book-store-502b9-default-rtdb.firebaseio.com",
    projectId: "the-book-store-502b9",
    storageBucket: "the-book-store-502b9.firebasestorage.app",
    messagingSenderId: "350537343600",
    appId: "1:350537343600:web:dbfc86521ceeebc941cab5",
    measurementId: "G-YJQ04TBGLS"
};

// Initialize Firebase
try {
    firebase.initializeApp(firebaseConfig);
    console.log('Firebase initialized successfully');
} catch (error) {
    console.error('Firebase initialization error:', error);
}

// Firebase Services
const auth = firebase.auth();
const database = firebase.database();

// Export for use in other files
window.firebaseAuth = auth;
window.firebaseDB = database;
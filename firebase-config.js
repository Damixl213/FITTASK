// Firebase Configuration
// IMPORTANT: Replace these with your actual Firebase project credentials
// Get them from: https://console.firebase.google.com/

export const firebaseConfig = {
    apiKey: "AIzaSyC_example_key_replace_this",
    authDomain: "fittrack-app-example.firebaseapp.com",
    projectId: "fittrack-app-example",
    storageBucket: "fittrack-app-example.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890"
};

/* 
TO SET UP FIREBASE:
1. Go to https://console.firebase.google.com/
2. Create a new project called "FitTrack"
3. Enable Authentication > Email/Password
4. Enable Firestore Database
5. Copy your config here
6. Update security rules in Firestore (see below)
*/

/* FIRESTORE SECURITY RULES (paste in Firebase Console > Firestore > Rules):

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Workouts collection under user
    match /users/{userId}/workouts/{workoutId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}

*/

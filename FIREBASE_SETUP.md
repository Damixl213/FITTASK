# Firebase Setup Instructions for FitTrack

## Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Name it "FitTrack" (or your preferred name)
4. Disable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Authentication
1. In Firebase Console, click "Authentication" in left menu
2. Click "Get started"
3. Click "Email/Password" under Sign-in method
4. Enable it and click "Save"

## Step 3: Create Firestore Database
1. Click "Firestore Database" in left menu
2. Click "Create database"
3. Choose "Start in test mode" (we'll add rules later)
4. Select your region
5. Click "Enable"

## Step 4: Get Your Config
1. Click the gear icon ⚙️ > Project settings
2. Scroll down to "Your apps"
3. Click the web icon </> to add a web app
4. Register app with nickname "FitTrack Web"
5. Copy the firebaseConfig object

## Step 5: Update Your Code
1. Open `firebase-config.js`
2. Replace the placeholder config with your actual config
3. Save the file

## Step 6: Set Firestore Security Rules
1. Go to Firestore Database > Rules
2. Paste this:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      match /workouts/{workoutId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

3. Click "Publish"

## Step 7: Test Your App
1. Open your app in a browser
2. Click "Sign up" and create an account
3. Log a workout
4. Check Firebase Console > Firestore to see your data!

## Troubleshooting
- **"Firebase not defined"**: Make sure you're using a local server (not file://)
- **CORS errors**: Use Live Server extension in VS Code
- **Auth errors**: Check Firebase Console > Authentication settings

## Free Tier Limits
- 50,000 reads/day
- 20,000 writes/day
- 1 GB storage
- Perfect for personal use!

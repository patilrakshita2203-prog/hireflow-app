# Hireflow — Firebase Job Marketplace

A full-stack job marketplace SaaS built with React + Firebase.

## Features

- **Authentication** — Email/password signup & login, persistent sessions, protected routes
- **3 Role Dashboards** — Worker, Employer, Admin — each with live Firestore data
- **Realtime** — All data updates instantly via `onSnapshot()` listeners
- **Worker** — Browse & search jobs, apply with one click, track application status
- **Employer** — Post jobs, manage listings, accept/reject/review applicants
- **Admin** — Platform-wide stats, user table, all jobs & applications

## Setup

### 1. Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication → Email/Password**
4. Enable **Firestore Database** (start in test mode, then apply the rules below)
5. Go to **Project Settings → Your Apps → Web** and register a web app
6. Copy your config

### 2. Add your Firebase config

Edit `src/firebase/config.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### 3. Firestore security rules

In Firebase Console → Firestore → Rules, paste the contents of `firestore.rules`.

### 4. Firestore indexes

Create these composite indexes (Firebase will prompt you with links when queries run):

- `jobs` collection: `status ASC, createdAt DESC`
- `applications` collection: `workerId ASC, appliedAt DESC`
- `applications` collection: `employerId ASC, appliedAt DESC`

### 5. Install and run

```bash
npm install
npm run dev
```

### 6. Deploy

```bash
npm run build
# Then deploy the dist/ folder to Firebase Hosting, Vercel, Netlify, etc.
```

## File Structure

```
src/
├── firebase/
│   └── config.js          ← Firebase init (add your keys here)
├── context/
│   └── AuthContext.jsx     ← Auth state, signup, login, logout
├── components/
│   ├── Navbar.jsx
│   ├── Navbar.css
│   └── ProtectedRoute.jsx
├── pages/
│   ├── AuthPage.jsx        ← Login / Signup
│   ├── Auth.css
│   ├── Dashboard.jsx       ← Role-based router
│   ├── WorkerDashboard.jsx ← Job browsing + applications
│   ├── WorkerDashboard.css
│   ├── EmployerDashboard.jsx ← Job posting + applicant management
│   ├── EmployerDashboard.css
│   ├── AdminDashboard.jsx  ← Platform overview + moderation
│   └── AdminDashboard.css
├── App.jsx
├── App.css
└── main.jsx
firestore.rules              ← Security rules to deploy
```

## Firestore data model

```
users/{uid}
  uid, name, email, role, createdAt

jobs/{jobId}
  title, description, location, type, salary,
  status, employerId, companyName, createdAt

applications/{appId}
  jobId, jobTitle, employerId, companyName,
  workerId, workerName, workerEmail,
  status, appliedAt
```

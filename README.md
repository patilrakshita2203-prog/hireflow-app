# 🧑‍🔧 ProHands – AI-Powered Labor Marketplace

<div align="center">

![ProHands Banner](https://img.shields.io/badge/ProHands-AI%20Labor%20Network-blue?style=for-the-badge)
[![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=white&style=flat-square)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Realtime%20DB-FFCA28?logo=firebase&logoColor=white&style=flat-square)](https://firebase.google.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwindcss&logoColor=white&style=flat-square)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-5+-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**Connecting skilled workers with employers in real-time. Smart. Fast. Reliable.**

[Demo](#-live-demo) • [Features](#-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [Contributing](#-contributing)

</div>

---

## 📸 Overview

ProHands is a modern, AI-powered labor marketplace platform that revolutionizes how skilled workers connect with job opportunities. Whether you're an electrician, plumber, carpenter, or other trade professional, ProHands helps you find nearby work instantly. Employers can discover vetted talent and post opportunities efficiently.

Built with React, Firebase, and cutting-edge web technologies, ProHands delivers a seamless experience for both workers and employers.

---

## 🚀 Live Demo

> 🔗 **[Deploy Your App](https://your-project-link.vercel.app)**  
> *Replace with your actual deployment link*

**Test Credentials:**
- **Worker Account:** `worker@example.com` | Password: `demo123`
- **Employer Account:** `employer@example.com` | Password: `demo123`

---

## 📋 Project Status

| Phase | Component | Status |
|-------|-----------|--------|
| **Phase 1** | Core Architecture | ✅ Completed |
| **Phase 2** | Feature Development | 🔄 In Progress |
| **Backend** | Firebase Integration | ✅ Connected |
| **Frontend** | UI & Routing | ✅ Completed |
| **Database** | Realtime Database | ✅ Active |

---

## ⚙️ Tech Stack

### Frontend
- **⚛️ React 18+** – Component-based UI library
- **⚡ Vite** – Lightning-fast build tool
- **🎨 Tailwind CSS** – Utility-first styling
- **📦 TanStack Router** – Type-safe routing
- **🧠 Lovable AI** – AI-generated UI components

### Backend & Services
- **🔥 Firebase Realtime Database** – Real-time data synchronization
- **🔐 Firebase Authentication** – Secure user management

### Development Tools
- **Node.js** – JavaScript runtime
- **npm/yarn** – Package management
- **ESLint** – Code quality
- **TypeScript** – Type safety (recommended)

---

## ✨ Key Features

### 👷 **Worker Module**
- ✅ Secure signup and login system
- ✅ Comprehensive worker profile creation
- ✅ Multi-skill selection (Electrician, Plumber, Carpenter, etc.)
- ✅ Real-time profile updates
- ✅ Firebase data persistence

### 🏢 **Employer Module**
- ✅ Browse available workers
- ✅ Post job opportunities
- ✅ Manage job listings
- ✅ Employer dashboard
- 🔄 Worker filtering & matching (In Progress)

### 🤖 **System Features**
- ✅ Role-based UI (Worker/Employer)
- ✅ Real-time database synchronization
- ✅ Responsive mobile-first design
- ✅ AI-powered interface generation
- ✅ Secure authentication flow

---

## 📁 Project Structure

```
ProHands/
├── src/
│   ├── routes/
│   │   ├── login.tsx              # Login page
│   │   ├── signup.tsx             # Worker/Employer signup
│   │   ├── dashboard.worker.tsx    # Worker dashboard
│   │   └── dashboard.employer.tsx  # Employer dashboard
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── JobCard.tsx
│   │   ├── WorkerCard.tsx
│   │   └── ...
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useWorkers.ts
│   │   └── ...
│   ├── firebase.ts                # Firebase configuration
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

---

## 🔥 Firebase Schema

### Database Structure

```
{
  "workers": {
    "user_id_1": {
      "name": "John Doe",
      "email": "john@example.com",
      "role": "worker",
      "skills": ["Electrician", "Plumbing"],
      "phone": "+91XXXXXXXXXX",
      "location": "New York, NY",
      "rating": 4.8,
      "createdAt": 1234567890
    }
  },
  "jobs": {
    "job_id_1": {
      "title": "Electrical Wiring Installation",
      "description": "Need experienced electrician for home wiring",
      "requiredSkills": ["Electrician"],
      "budget": 5000,
      "location": "New York, NY",
      "employerId": "employer_id_1",
      "status": "open",
      "createdAt": 1234567890
    }
  },
  "employers": {
    "employer_id_1": {
      "companyName": "BuildCo Solutions",
      "email": "contact@buildco.com",
      "phone": "+91XXXXXXXXXX",
      "location": "New York, NY",
      "postedJobs": ["job_id_1"],
      "rating": 4.9
    }
  }
}
```

---

## 🎯 Current Progress

### ✅ Completed
- [x] Core UI design with Lovable AI
- [x] Authentication pages (Login/Signup)
- [x] Firebase project setup & configuration
- [x] Realtime database connection
- [x] Worker signup workflow
- [x] Dashboard routing & navigation
- [x] Role-based access control

### 🔄 In Progress
- [ ] Dynamic job listing system
- [ ] AI-based worker-job matching
- [ ] Profile editing & updates
- [ ] Real-time notifications
- [ ] Search & filtering functionality

### 📅 Upcoming Features
- [ ] Location-based job search
- [ ] WhatsApp integration
- [ ] IVR (Interactive Voice Response)
- [ ] Admin analytics dashboard
- [ ] Payment integration
- [ ] Reviews & ratings system
- [ ] Chat/messaging between workers & employers

---

## 🛠️ Installation & Setup

### Prerequisites
- **Node.js** v16+ installed
- **npm** or **yarn** package manager
- **Firebase account** (free tier available)

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/ProHands.git
cd ProHands
```

### Step 2: Install Dependencies

```bash
npm install
# or
yarn install
```

### Step 3: Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_DATABASE_URL=your_database_url
```

### Step 4: Run Development Server

```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:5173` in your browser.

### Step 5: Build for Production

```bash
npm run build
# or
yarn build
```

---

## 📚 Usage Guide

### For Workers

1. **Sign Up** → Create account with email & password
2. **Complete Profile** → Add name, phone, location
3. **Select Skills** → Choose your specializations
4. **Browse Jobs** → View available opportunities
5. **Apply** → Submit applications to jobs

### For Employers

1. **Sign Up** → Create employer account
2. **Complete Profile** → Add company details
3. **Post Job** → Create job listings with requirements
4. **Browse Workers** → Search available talent
5. **Hire** → Connect with suitable workers

---

## 🤝 Contributing

Contributions are welcome! Follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Code Style
- Use ESLint for code quality
- Follow React best practices
- Write meaningful commit messages
- Add comments for complex logic

---

## 📖 Documentation

- **[Firebase Setup Guide](docs/FIREBASE_SETUP.md)** – How to configure Firebase
- **[API Reference](docs/API.md)** – Available functions & hooks
- **[Architecture](docs/ARCHITECTURE.md)** – System design overview
- **[Deployment Guide](docs/DEPLOYMENT.md)** – Deploy to Vercel/Netlify

---

## 🐛 Known Issues

- ⚠️ Job matching algorithm in alpha stage
- ⚠️ WhatsApp integration pending
- ⚠️ Admin dashboard UI not finalized

Report bugs via [GitHub Issues](https://github.com/your-username/ProHands/issues)

---

## 💡 What This Project Demonstrates

- ✅ Full-stack web application development
- ✅ Backend integration with Firebase
- ✅ React routing & component architecture
- ✅ Real-time database management
- ✅ Responsive UI/UX design
- ✅ Authentication & authorization
- ✅ State management best practices
- ✅ AI-assisted interface design

---

## 🎓 Learning Outcomes

Through building ProHands, you'll learn:
- How to structure a modern React application
- Firebase Realtime Database integration
- Real-time data synchronization
- User authentication flows
- Responsive design with Tailwind CSS
- TypeScript for type safety
- Component reusability patterns
- API integration

---

## 📝 License

This project is licensed under the **MIT License** – see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Rakshita Patil**  
B.Tech Computer Science Engineering  
📧 Email: [your-email@example.com]  
🔗 GitHub: [@your-username](https://github.com/your-username)  
🔗 LinkedIn: [Your LinkedIn Profile]

### Project Details
- **Project Name:** ProHands – Smart Labor Network System
- **Course:** EL Phase (Engineering Lab)
- **Current Status:** Phase 2 Working Prototype
- **Last Updated:** May 2026

---

## 🙏 Acknowledgments

- 🎨 **Lovable AI** for UI component generation
- 🔥 **Firebase** for backend infrastructure
- ⚛️ **React Community** for excellent documentation
- 🎯 **TanStack** for powerful routing solutions

---

## ⭐ Support This Project

If you found this project helpful, please:

- ⭐ **Star** this repository
- 🔄 **Share** it with others
- 💬 **Leave feedback** via GitHub Issues
- 🤝 **Contribute** to the codebase

### Star This Repo ⭐

```bash
# Show your support!
```

---


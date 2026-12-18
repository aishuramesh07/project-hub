# ProjectHub — Real-Time Project Management & Team Collaboration Platform

A full-stack project management and team collaboration web application built with **React**, **Tailwind CSS**, and **Supabase**.

🔗 **Live Demo:** https://project-hub-teal-nu.vercel.app/auth

---

## ✨ Key Features

- **Authentication & Profile Management:** Secure user signup, login, logout, and custom profile photo uploads powered by Supabase Auth and Supabase Storage.
- **Role-Based Access Control (RBAC):** Supports **Admin**, **Manager**, and **Member** roles with tailored permissions.
- **Workspace Dashboard:** Real-time KPI summary cards (Total Projects, Active Tasks, Team Members, Completion Rate) and project progress tracking.
- **Project Management & Cloud Storage:** Create, edit, and delete projects with progress sliders and start/end dates, and upload, download, or delete project files (PDFs, images, documents) via Supabase Storage.
- **Task Management & Kanban Board:** Create tasks with priorities and deadlines, and move them across **To Do**, **In Progress**, and **Completed** columns with real-time database sync.
- **Real-Time Team Chat:** Instant project-wise messaging with inline message editing and deletion powered by Supabase Realtime subscriptions.
- **Automated Notifications:** Live unread badge alerts, interactive notification dropdown previews, one-click "Mark all as read", and automated updates for task assignments and project changes.
- **Project Analytics:** Visual task completion trends and workload insights using Recharts.

---

## 🛠️ Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Lucide Icons, Recharts
- **Backend & Database:** Supabase (PostgreSQL, Auth, Realtime, Storage)
- **Deployment:** Vercel

---

## 🚀 Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/aishuramesh07/project-hub
   cd project-hub
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://xyneqrawqghxaopbzbse.supabase.co
   VITE_SUPABASE_ANON_KEY=https://xyneqrawqghxaopbzbse.supabase.co
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

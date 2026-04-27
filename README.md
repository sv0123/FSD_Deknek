# 🚀 TaskFlow - Full Stack Project Management Tool

TaskFlow is a fully functional, end-to-end "Project Management & Task Tracker" application. It provides real user authentication, persistent data storage, and a beautiful, dynamic glassmorphism user interface.

## ✨ Features
- **Real User Authentication**: Secure Login & Signup using `bcryptjs` and `jsonwebtokens` (JWT) stored safely in HTTP-only cookies.
- **RESTful Backend System**: A structured `Node.js` and `Express.js` backend with dedicated routing, middleware, and controllers.
- **Database Integration**: Fully integrated with MongoDB Atlas and modeled using `Mongoose`.
- **CRUD Operations**: Users can create, read, update, and delete their own personal tasks.
- **Modern UI/UX**: Premium aesthetic featuring dark mode, glassmorphism styling, and responsive dynamic layouts.

---

## 💻 Tech Stack
**Frontend:**
- React (bootstrapped with Vite)
- React Router DOM
- Axios (for API requests)
- Vanilla CSS 

**Backend:**
- Node.js & Express
- MongoDB Atlas & Mongoose
- JSON Web Tokens (JWT)
- bcryptjs (for password hashing)
- CORS & Cookie Parser

---

## 📂 Project Structure
```text
📦 deknek
┣ 📂 backend
┃ ┣ 📂 middleware  # Authentication guards
┃ ┣ 📂 models      # Mongoose Schemas (User.js, Task.js)
┃ ┣ 📂 routes      # Express endpoints (auth.js, tasks.js)
┃ ┣ 📜 database.js # MongoDB connection logic
┃ ┗ 📜 server.js   # Main Express application entry point
┗ 📂 frontend
  ┣ 📂 src
  ┃ ┣ 📂 assets     # Images and SVGs
  ┃ ┣ 📂 components # React Components (Login, Dashboard, etc.)
  ┃ ┣ 📜 api.js     # Axios configuration and baseURL setup
  ┃ ┣ 📜 App.jsx    # Application Router setup
  ┃ ┗ 📜 index.css  # Global Design System
```

---

## 🛠️ Environment Variables

To run this project locally or in production, you will need to add environment variables.

**Backend (`backend/.env`):**
```env
PORT=5000
JWT_SECRET=supersecret1234567890_internship
NODE_ENV=development
MONGODB_URI=your_mongodb_atlas_connection_string
FRONTEND_URL=your_vercel_frontend_url # For production CORS rules
```

**Frontend (`frontend/.env`):**
```env
VITE_API_URL=your_render_backend_url/api
```

---

## 🚀 Run Locally

### 1. Database Setup
Ensure you have created a free MongoDB cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas). Get your connection string and add it to `backend/.env`.

### 2. Start the Backend
Open a terminal and run:
```bash
cd backend
npm install
npm run dev
```

### 3. Start the Frontend
Open a new, separate terminal and run:
```bash
cd frontend
npm install
npm run dev
```

The application will be running at **http://localhost:5173**.

---

## 🌐 Deployment 

This application is decoupled and designed to be deployed separately for maximum performance.

### 1. Backend (Render)
1. Push your code to GitHub.
2. Sign in to [Render.com](https://render.com) and create a **Web Service**.
3. Point it to the `backend` folder.
4. Set Build command to `npm install` and Start command to `node server.js`.
5. Add your `PORT`, `JWT_SECRET`, `FRONTEND_URL`, and `MONGODB_URI` environment variables.

### 2. Frontend (Vercel)
1. Sign in to [Vercel](https://vercel.com) and import your repository.
2. Set the Root Directory to `frontend`.
3. Add the `VITE_API_URL` environment variable containing your newly deployed Render API URL.
4. Deploy the frontend.

---

**Built with ❤️ for the Full Stack Developer Internship Assignment.**

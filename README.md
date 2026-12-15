# Softobiz Website Clone & CMS (MERN Stack)

A full-stack MERN recreation of **https://softobiz.com/** with a single-page CMS Admin Dashboard connected to MongoDB.

## Folder Structure
- `backend/` — Node.js + Express + Mongoose REST API, JWT authentication, and Multer image uploads
- `frontend/` — React.js + Vite + Tailwind CSS + Axios + React Router DOM

## Running the Project Locally

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
The backend runs on `http://localhost:5000` and automatically seeds the initial Softobiz homepage content and default admin user if the database is empty.

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

## Admin CMS Credentials
- **Login URL:** `http://localhost:5173/admin/login`
- **Dashboard URL:** `http://localhost:5173/admin`
- **Default Email:** `admin@softobiz.com`
- **Default Password:** `Admin@123`

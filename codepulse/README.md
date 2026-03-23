# CodePulse - Job Portal & Coding Preparation

CodePulse is a comprehensive platform designed to help students and professionals land their dream tech jobs. It features a job portal, curated preparation resources, and a built-in online judge for practicing coding problems.

## Tech Stack
- **Frontend**: React (Vite), Framer Motion, Lucide React
- **Backend**: Node.js, Express, MySQL, JWT
- **Execution**: Judge0 API integration

## Prerequisites
1. **MySQL**: Ensure MySQL is installed and running.
2. **Judge0**: Get an API Key from [RapidAPI (Judge0)](https://rapidapi.com/judge0/api/judge0-ce).

## Setup Instructions

### 1. Database Setup
- Create a database named `codepulse` in MySQL.
- Use the schema provided in `backend/db.sql` to create tables.

### 2. Backend Configuration
- Navigate to `backend/`.
- Edit the `.env` file and provide your MySQL credentials and Judge0 API Key.
- Run `npm install`.
- Run `node seed.js` to populate the initial data.
- Run `npm run dev` to start the backend.

### 3. Frontend Configuration
- Navigate to `frontend/`.
- Run `npm install`.
- Run `npm run dev` to start the frontend.

## Default Credentials (after seeding)
- **Admin**: admin@codepulse.com / admin123
- **User**: (Register your own account)

## Features
- **Job Portal**: View and track latest job openings from top companies.
- **Preparation Material**: High-quality notes on Aptitude, DSA, and Technical rounds.
- **Online Judge**: Practice coding in Python/C++ with real-time feedback.
- **Premium UI**: Modern dark theme with smooth animations.

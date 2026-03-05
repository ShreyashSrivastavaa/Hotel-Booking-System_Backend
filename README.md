

🏨 𝙃𝙤𝙩𝙚𝙡 𝘽𝙤𝙤𝙠𝙞𝙣𝙜 𝙎𝙮𝙨𝙩𝙚𝙢 – 𝘽𝙖𝙘𝙠𝙚𝙣𝙙


A scalable backend API for a Hotel Booking System built with Node.js and Express.
It provides RESTful APIs for managing users, rooms, and hotel bookings.

This project demonstrates backend architecture, authentication, and database operations commonly used in real-world booking platforms.

🚀 Features

✔ User Authentication & Authorization
✔ Hotel Room Management
✔ Booking & Reservation System
✔ RESTful API Architecture
✔ Secure JWT Authentication
✔ CRUD Operations for Rooms & Bookings
✔ Database Integration

🛠 Tech Stack
Technology	Usage
Node.js	Backend Runtime
Express.js	Server Framework
MongoDB	Database
JWT	Authentication
JavaScript	Programming Language
REST API	API Communication
📂 Project Structure
Hotel-Booking-System_Backend
│
├── controllers
├── routes
├── models
├── middleware
├── config
├── server.js
└── package.json
⚙ Installation
1️⃣ Clone Repository
git clone https://github.com/ShreyashSrivastavaa/Hotel-Booking-System_Backend.git
2️⃣ Go to Project Folder
cd Hotel-Booking-System_Backend
3️⃣ Install Dependencies
npm install
🔐 Environment Variables

Create a .env file in the root directory.

PORT=5000
MONGO_URI=your_database_url
JWT_SECRET=your_secret_key
▶ Running the Project
Development Mode
npm run dev
Production Mode
npm start

Server will run at:

http://localhost:5000
📡 API Endpoints
Authentication
POST /api/auth/register
POST /api/auth/login
Rooms
GET /api/rooms
POST /api/rooms
PUT /api/rooms/:id
DELETE /api/rooms/:id
Bookings
GET /api/bookings
POST /api/bookings
DELETE /api/bookings/:id
📈 Future Improvements

🔹 Payment Gateway Integration
🔹 Email Confirmation for Bookings
🔹 Admin Dashboard
🔹 Room Availability Calendar
🔹 Image Upload for Hotels

👨‍💻 Author

Shreyash Srivastava

GitHub
https://github.com/ShreyashSrivastavaa

✅ This version includes:

Tech logos

GitHub badges

Clean tables

Professional sections

Recruiter-friendly structure

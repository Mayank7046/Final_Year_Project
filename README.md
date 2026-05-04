<div align="center">
    <img src="/Frontend//public/logo-quickride-green.png" height="100px" alt="Ride Automatic transport hub Logo">
</div>

# Ride Automatic transport hub - My Full Stack Ride Booking Application

Welcome to **Ride Automatic transport hub**! I built this project from scratch to provide a seamless and fully functional ride-booking experience. Ride Automatic transport hub features real-time location tracking, secure user authentication, fare estimation, and real-time chat between riders and captains (drivers). The application boasts a clean, responsive user interface and a robust backend designed for performance and scalability.

This project represents my deep dive into building scalable, real-time web applications using modern full-stack technologies.

---

## 📚 Table of Contents

1. [Tech Stack](#tech-stack)
2. [Features](#features)
3. [Screenshots](#screenshots)
4. [Quick Start](#quick-start)
5. [Environment Variables](#environment-variables)
6. [License](#license)

---

## ⚙️ Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,react,nodejs,express,mongo,tailwind,gcp,npm,vercel,git,gmail,postman&perline=7" alt="Tech Stack" />
</p>

| **Category**       | **Technologies / Tools**                                              |
| ------------------ | --------------------------------------------------------------------- |
| **Frontend**       | HTML, CSS, React.js, Tailwind CSS, Google Maps                        |
| **Backend**        | Node.js, Express.js, MongoDB, Socket.IO, NodeMailer, Google Maps APIs |
| **Authentication** | JWT (JSON Web Token), bcrypt                                          |
| **Deployment**     | Vercel, Render                                                        |
| **Dev Tools**      | Postman, npm, Nodemon, ESLint, Custom Logger                          |

---

## ✨ Features

### 🔐 Authentication & Authorization
- Secure email/password login with full form validation.
- Email verification and logout functionality.
- Forgot and change password support.
- Role-based access control for both Riders and Captains.
- Session handling and robust route protection.

### 🧑🏻 User Management
- Edit personal profile details (name, email, phone).
- Comprehensive ride history tracking.
- Interactive and validated user inputs.

### 📍 Location & Mapping
- Pickup and destination selection with address auto-complete.
- Real-time location tracking on interactive maps.
- Route visualization with accurate distance and estimated time calculation.

### 🚖 Ride Booking System
- Support for multiple ride types: Car, Bike, and Auto.
- Live ride status updates: Pending, Accepted, Ongoing, Completed, Cancelled.
- Concurrency control: A ride request can only be accepted by one captain at a time.
- Automatic ride cancellation after a specific timeout.
- Accurate fare estimation based on dynamic distance and time.

### 🔄 Real-Time Updates
- WebSocket-based (Socket.IO) updates for ride status and live locations.
- Real-time in-app chat between the rider and the captain.
- Chat messages are stored in the database with precise timestamps.
- Secure access control ensures only the assigned rider and captain can view their conversation.

### 👨‍✈️ Captain (Driver) Interface
- Accept or reject incoming ride requests effortlessly.
- Real-time updates for trip progress.
- Role-specific access tailored to driver actions.

### 🧰 System Utilities
- Custom logger to persist frontend and backend logs in the database.
- Force reset feature to clear all local app data and recover from unstable states.
- Popup alert system for immediate feedback (success, error, warning).

---

## 🖼️ Screenshots

<details>
<summary>Authentication</summary>

![User Auth](./Frontend/public/screens/user-auth.png)

</details>

<details>
<summary>Sidebar Navigation</summary>

![Sidebar](./Frontend/public/screens/sidebar.png)

</details>

<details>
<summary>User Module</summary>

![User Module](./Frontend/public/screens/user-module.png)

</details>

<details>
<summary>Captain Module</summary>

![Captain Module](./Frontend/public/screens/captain-module.png)

</details>

---

## ⚡ Quick Start

### 📁 Project Structure

```text
📂 Backend      // Node.js + Express server
📂 Frontend     // React.js application
```

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Ride-Automatic-transport-hub
```

### 2. Install Dependencies

#### Frontend
```bash
cd Frontend
npm install
```

#### Backend
```bash
cd ../Backend
npm install
```

### 3. Run the Application locally

#### Frontend (React + Vite)
```bash
npm run dev
```

#### Backend (Node.js + Express)
```bash
npm run dev
```

### 4. Open the App
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend**: [http://localhost:3000](http://localhost:3000)

---

## 🌐 Environment Variables

Create `.env` files in both the `Frontend/` and `Backend/` directories. Example `.env.example` files are provided in the folders to help you get started quickly.

### Frontend `.env`
```env
VITE_SERVER_URL=http://localhost:3000
VITE_ENVIRONMENT=development
VITE_RIDE_TIMEOUT=90000
```

### Backend `.env`
```env
PORT=3000
RELOAD_INTERVAL=10
SERVER_URL=http://localhost:3000
CLIENT_URL=http://localhost:5173
ENVIRONMENT=development
MONGODB_PROD_URL=<your-mongodb-atlas-url>
MONGODB_DEV_URL=mongodb://127.0.0.1:27017/rideAutomaticTransportHub
JWT_SECRET=<your-jwt-secret>
GOOGLE_MAPS_API=<your-google-maps-api-key>
MAIL_USER=<your-gmail-id>
MAIL_PASS=<your-app-password>
```



# Doorstep Sanitization Providers (DSP) — Full-Stack Booking Platform

A full-stack MERN web application for **Doorstep Sanitization Providers (DSP)**, offering doorstep car & bike washing, interior cabin detailing, anti-bacterial sanitization, and rooftop solar panel & sofa cleaning across Pune & PCMC.

---

## Key Features

- **Authentication & Google OAuth 2.0:**
  - Seamless **"Continue with Google"** sign-in (`@react-oauth/google` + `google-auth-library` server-side ID token verification) alongside traditional Email/Password registration and JWT session management (`bcryptjs` + `jsonwebtoken`).
- **"6th Wash Free" Loyalty Tracker:**
  - Tracks completed customer washes in MongoDB (`washCount`) and displays live loyalty progress directly in the navigation bar.
- **Account-Scoped Service Cart & Checkout:**
  - Dynamic package and add-on selection with quantity controls, automatic guest-to-account cart merging on login, and clean cart isolation on logout.
  - Integrated checkout drawer with WhatsApp booking confirmation formatting.
- **Interactive DSP Quick Desk & Support:**
  - Floating customer support widget featuring instant FAQ answers, quick booking navigation, and a direct enquiry form synced with MongoDB (`/api/enquiries`).
- **Responsive Modern UI:**
  - Built with React, Tailwind CSS, Framer Motion scroll/micro-interactions, and Lucide icons.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS, Framer Motion, Lucide React, `@react-oauth/google` |
| **Backend** | Node.js, Express.js, Mongoose, `google-auth-library`, `jsonwebtoken`, `bcryptjs`, CORS |
| **Database** | MongoDB (Local / MongoDB Atlas) |

---

## Project Structure

```text
LuxaryCarWash/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Auth, booking, and enquiry request handlers
│   │   ├── middleware/      # JWT authentication middleware
│   │   ├── models/          # Mongoose schemas (User, Booking, Enquiry)
│   │   └── routes/          # Express API routes (/api/auth, /api/bookings, /api/enquiries)
│   ├── .env                 # Backend environment variables (not committed)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, Hero, PackagesSection, CartDrawer, AuthModal, Footer, etc.
│   │   ├── context/         # AuthContext (JWT & Google session state)
│   │   ├── utils/           # WhatsApp booking URL builder
│   │   ├── App.jsx          # Main layout, account-scoped cart sync, and Quick Desk
│   │   └── main.jsx         # GoogleOAuthProvider & AuthProvider root wrapper
│   ├── .env                 # Frontend environment variables (not committed)
│   └── package.json
└── README.md

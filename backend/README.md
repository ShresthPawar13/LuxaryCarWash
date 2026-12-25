# Doorstep Sanitization Providers (DSP) — Full-Stack Booking Platform

A full-stack MERN web application for **Doorstep Sanitization Providers (DSP)**, offering doorstep car & bike washing, interior cabin detailing, anti-bacterial sanitization, and rooftop solar panel & sofa cleaning across Pune & PCMC. Handles online wash slot bookings, real-time bay capacity checks, automatic loyalty tracking (6th wash free), Google OAuth 2.0 authentication, WhatsApp booking redirect generation, customer enquiries, and protected admin booking management.

---

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, Lucide React, `@react-oauth/google`
- **Backend:** Node.js, Express.js (ES Modules), `google-auth-library`, `jsonwebtoken`, `bcryptjs`, CORS
- **Database:** MongoDB with Mongoose ODM (Local / MongoDB Atlas)
- **Integrations:** Automated WhatsApp `wa.me` Booking & Enquiry Link Generator, Google Cloud OAuth 2.0
- **Security:** Google ID token verification, JWT session management, header-based Admin API Key authentication (`x-admin-key`), CORS, server-side input validation

---

## Project Structure

```text
LuxaryCarWash/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                  # MongoDB connection setup
│   │   ├── controllers/
│   │   │   ├── bookingController.js   # Slot checks, loyalty counter, booking & admin logic
│   │   │   └── enquiryController.js   # Contact form enquiry handling
│   │   ├── data/
│   │   │   └── servicesCatalog.js     # Bike, Car & Detailing packages + time slots
│   │   ├── middleware/
│   │   │   └── adminAuth.js           # Protects /admin endpoints via x-admin-key
│   │   ├── models/
│   │   │   ├── Booking.js             # Booking schema + auto-generated booking codes
│   │   │   ├── Enquiry.js             # Customer enquiry schema
│   │   │   └── User.js                # User schema (Google ID, washCount loyalty field)
│   │   ├── routes/
│   │   │   ├── authRoutes.js          # Register, login, Google OAuth & /me routes
│   │   │   ├── bookingRoutes.js       # Public & admin booking routes
│   │   │   ├── enquiryRoutes.js       # Public & admin enquiry routes
│   │   │   └── serviceRoutes.js       # Service catalog routes
│   │   ├── utils/
│   │   │   └── whatsappHelper.js      # Pre-filled WhatsApp URL builder
│   │   └── server.js                  # App entry point
│   ├── .env                           # Backend environment variables (ignored in Git)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/                # Navbar, Hero, PackagesSection, CartDrawer, AuthModal, Footer
│   │   ├── context/
│   │   │   └── AuthContext.jsx        # JWT & Google session state
│   │   ├── utils/
│   │   │   └── whatsapp.js            # Frontend WhatsApp booking URL builder
│   │   ├── App.jsx                    # Main layout, account-scoped cart sync & Quick Desk
│   │   └── main.jsx                   # GoogleOAuthProvider & AuthProvider root wrapper
│   ├── .env                           # Frontend environment variables (ignored in Git)
│   └── package.json
├── .gitignore
└── README.md
# VoyageAI — Smart Indian Tour Booking & AI Travel Planner

**VoyageAI** is a full-stack MERN travel booking and AI itinerary planning platform tailored for Indian destinations—featuring a **28-theme Indian Festival & Seasonal Engine**, **Solo / Couple / Family dynamic pricing**, **VoyagePay simulated checkout (UPI, Card, NetBanking)**, and **automated HTML booking receipt emails**.

---

## Key Features

### 1. AI Travel & Itinerary Planner
- Generates weighted Indian destination matches based on travel style, season, duration, and INR budget.
- Produces day-by-day itineraries, itemized cost splits, and weather-smart packing checklists.

### 2. 28-Theme Indian Festival & Seasonal Engine (MongoDB-Synced)
- **15 Indian Festivals:** Diwali, Holi, Lohri, Baisakhi, Raksha Bandhan, Bhai Dooj, Ganesh Chaturthi, Navratri, Dussehra, Karwa Chauth, Makar Sankranti, Janmashtami, Eid, Onam, and Pongal.
- **5 Seasons & 8 Occasions:** Summer Break, Winter Snowfall, Spring Blossom, Monsoon Mist, Autumn Trails, Christmas, New Year, Valentine's Day, Halloween, Mother's Day, Father's Day, Children's Day, and World Tourism Day.
- **Automatic Multi-Year Calendar Scheduler:** Automatically activates themes around lunar and solar festival dates, splits overlapping windows cleanly, and persists Super Admin overrides globally in MongoDB (`ThemeSetting`).
- **Custom Festive Decor & Full-Page Backgrounds:** Pairs custom SVG garlands and corner illustrations with theme-matched full-screen backdrops in `frontend/public/`.

### 3. Solo / Couple / Family Group Pricing & Promo Engine
- Automatically detects traveler group tiers (**Solo**, **Couple**, **Family**) at checkout.
- Validates both Admin-created MongoDB offers and active festival promo codes (e.g., `DIWALI25`, `LOHRI20`, `XMAS25`) on both frontend and backend.

### 4. VoyagePay Checkout & Automated Email Receipts
- Interactive payment modal supporting **UPI (QR + UPI ID)**, **Credit/Debit Card**, **NetBanking**, and **Pay Later (Reserve Now)**.
- Sends formatted HTML booking and payment confirmation receipts via **Nodemailer** (`backend/utils/sendEmail.js`).

### 5. Role-Based Access Control (User, Demo Admin & Super Admin)
- **Travelers:** Browse destinations/packages, save favorites, book tours, submit verified reviews, and manage bookings in their dashboard.
- **Super Admin:** Full CRUD over destinations, tours, users, bookings, reviews, special offers, and global theme schedules.
- **Demo Admin (`admin@voyageai.com`):** Safe read-only portfolio preview mode protected by `blockDemoAdmin` middleware.

---

## Tech Stack

- **Frontend:** React 18, Vite, React Router v6, Tailwind CSS, Framer Motion, Axios, React Hot Toast
- **Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose ODM, JSON Web Tokens (JWT), Bcrypt, Nodemailer
- **Deployment:** Vercel (Frontend) & Render (Backend API)

---

## Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
CLIENT_URL=https://vercel.app
SMTP_USER=your_gmail_address
SMTP_PASS=your_16_char_gmail_app_password

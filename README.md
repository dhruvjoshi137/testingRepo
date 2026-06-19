# Volunteer Management System - NayePankh 🤝

A modern, full-stack volunteer management application built with **MERN stack** (MongoDB, Express, React, Node.js). Designed with professional UI/UX for managing volunteer registrations, approvals, and community engagement.

## ✨ Features

### Registration Module
- **Enhanced Registration Form** with validation
  - Name, Email, Phone, City, Skills & Expertise
  - Experience Level selector (Beginner, Intermediate, Advanced)
  - Real-time form validation with error feedback
  - Toast notifications for submission status

### Admin Dashboard - Intermediate Proficiency Features
- **Live Statistics Dashboard**
  - Total volunteers count
  - Pending registrations
  - Approved volunteers
  - Rejected registrations
  
- **Advanced Search & Filtering**
  - Search by name, email, phone, or skills
  - Filter by status (Pending, Approved, Rejected)
  - Filter by experience level
  - Sort by recent, oldest, or alphabetical

- **Volunteer Management**
  - View all volunteer details in professional table
  - **Edit** volunteer information inline
  - **Approve** pending registrations
  - **Reject** registrations with reasons
  - **Delete** volunteers from database
  - Status badges with color coding

- **Data Export**
  - CSV export with all volunteer information
  - Includes all fields: Name, Email, Phone, City, Skills, Experience, Status, Created Date

- **Responsive Design**
  - Mobile-friendly interface
  - Tablet optimized
  - Professional modern styling with smooth animations

## 📊 Project Structure

```
NayePankh/
├── backend/
│   ├── models/
│   │   └── Volunteer.js (Enhanced with city, experience, approval dates)
│   ├── controllers/
│   │   └── volunteerController.js (Search, stats, edit, delete, reject)
│   ├── routes/
│   │   └── volunteerRoutes.js (7 API endpoints)
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── VolunteerRegistrationForm.jsx (Enhanced form)
│   │   │   ├── AdminDashboard.jsx (Full-featured dashboard)
│   │   │   ├── StatisticsCard.jsx (New)
│   │   │   ├── Toast.jsx (New - notifications)
│   │   │   └── Modal.jsx (New - confirmations)
│   │   ├── styles/
│   │   │   ├── Toast.css
│   │   │   ├── Modal.css
│   │   │   └── Statistics.css
│   │   ├── App.jsx
│   │   ├── App.css (Completely redesigned)
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js v14+ installed
- MongoDB Atlas account (cloud) or local MongoDB instance
- npm or yarn package manager

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies (first time only):
   ```bash
   npm install
   ```

3. Configure MongoDB connection in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/volunteer-system?appName=Cluster0
   PORT=5000
   ```

4. Start the backend server:
   ```bash
   npm start
   ```
   
   Or with auto-reload during development:
   ```bash
   npm run dev
   ```

   Backend runs on: `http://localhost:5000`

### Frontend Setup

1. In a new terminal, navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies (first time only):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   Frontend runs on: `http://localhost:5173`

### Vercel Deployment

1. Deploy the backend first on a host like Render, Railway, or Fly.io.
2. In Vercel, import the repo and set the project root to `frontend`.
3. Add an environment variable in Vercel:
  ```
  VITE_API_URL=https://your-backend-domain.com
  ```
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy the app.

For local development, create `frontend/.env` with:
```
VITE_API_URL=http://localhost:5000
```

## 🔌 API Endpoints

### Create Volunteer
- **POST** `/api/volunteers`
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "skills": "Teaching, Mentoring",
    "city": "New York",
    "experience": "intermediate"
  }
  ```

### Get All Volunteers
- **GET** `/api/volunteers` - Returns all volunteers sorted by newest first

### Search Volunteers
- **GET** `/api/volunteers/search?query=john&status=pending&experience=intermediate`
  - Query by name, email, phone, or skills
  - Optional status filter: pending, approved, rejected
  - Optional experience filter: beginner, intermediate, advanced

### Get Statistics
- **GET** `/api/volunteers/stats`
  - Returns counts: total, pending, approved, rejected
  - Experience level breakdown

### Approve Volunteer
- **PUT** `/api/volunteers/:id/approve` - Approve pending volunteer

### Reject Volunteer
- **PUT** `/api/volunteers/:id/reject`
  ```json
  {
    "reason": "Does not meet requirements"
  }
  ```

### Update Volunteer
- **PUT** `/api/volunteers/:id`
  ```json
  {
    "name": "Updated Name",
    "notes": "Additional notes",
    "experience": "advanced"
  }
  ```

### Delete Volunteer
- **DELETE** `/api/volunteers/:id` - Remove volunteer from database

## 💻 How to Use

### Volunteer Registration
1. Open `http://localhost:5173` in your browser
2. Click on **"Register"** tab
3. Fill in all required fields:
   - Full Name
   - Email Address
   - Phone Number
   - City (optional)
   - Experience Level
   - Skills & Expertise
4. Click **"Submit Registration"**
5. Success toast notification confirms submission

### Admin Dashboard
1. Click on **"Admin Dashboard"** tab
2. View **Statistics Cards** at the top:
   - Total volunteers
   - Pending approvals
   - Approved count
   - Rejected count

3. **Search & Filter**:
   - Use search box to find volunteers by name, email, phone, or skills
   - Filter by Status (All, Pending, Approved, Rejected)
   - Filter by Experience Level
   - Sort by Most Recent, Oldest First, or Alphabetical

4. **Manage Volunteers**:
   - View all volunteer details in the table
   - **Edit** (pencil icon) - Update volunteer information
   - **Approve** (checkmark) - Move from pending to approved
   - **Reject** (X) - Reject pending registration
   - **Delete** (trash) - Remove volunteer record

5. **Export Data**:
   - Click **"Download CSV"** button
   - File downloads as `volunteers.csv`
   - Open in Excel or spreadsheet application

## 🎨 Design & Styling

- **Modern Color Scheme**:
  - Primary: Teal (#1abc9c)
  - Secondary: Dark Blue (#2c3e50)
  - Success: Green (#10b981)
  - Warning: Amber (#f59e0b)
  - Danger: Red (#ef4444)

- **Professional UI Components**:
  - Smooth animations and transitions
  - Responsive layout for all devices
  - Hover effects on interactive elements
  - Loading states and empty states
  - Toast notifications for feedback
  - Modal dialogs for confirmations

## 📱 Responsive Design

- ✅ Desktop (1024px+) - Full layout with all features
- ✅ Tablet (768px-1023px) - Optimized grid layout
- ✅ Mobile (480px-767px) - Stacked layout
- ✅ Small Mobile (<480px) - Single column, optimized for touch

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18.2.0, Vite 4.3.9, CSS3 |
| **Backend** | Node.js, Express 4.18.2, Mongoose 7.0.0 |
| **Database** | MongoDB Atlas (Cloud) |
| **Validation** | Form validation + Backend validation |
| **Styling** | Custom CSS with CSS Grid & Flexbox |

## 🔒 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database?appName=Cluster0
PORT=5000
```

### Frontend (.env)
Backend URL is hardcoded as `http://localhost:5000` (for development)

## 📝 Development Tips

- Backend runs on port **5000** (configurable in `.env`)
- Frontend runs on port **5173** (configurable in `vite.config.js`)
- CORS is enabled for cross-origin requests
- Each field is validated on both frontend and backend
- Database changes are reflected in real-time with toast feedback
- MongoDB validation ensures data integrity

## ✅ Features Completion Level

- **Beginner Features**: Registration, Basic Dashboard, CSV Export ✅
- **Intermediate Features**: Search, Filtering, Edit, Delete, Statistics, Toast Notifications, Modals ✅
- **Advanced Features** (Ready for future): Role-based access, Email notifications, Volunteer profiles, Analytics dashboard

## 🚢 Deployment Ready

The application structure is production-ready:
- Proper error handling
- Input validation (frontend & backend)
- CORS configuration
- Environment variables
- Responsive design
- Performance optimized

## 📞 Support

For issues or improvements, check:
1. Backend logs (terminal where `npm start` is running)
2. Browser console (F12 Developer Tools)
3. MongoDB Atlas dashboard for database issues

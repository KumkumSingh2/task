# Business Enquiry Management System

A robust, full-stack application for managing and tracking business enquiries. Features a modern dashboard, secure JWT authentication, and streamlined enquiry lifecycle management.

## 🚀 Features

- **Authentication**: JWT-based secure login and registration system.
- **Dashboard Overview**: Access analytics, statistics, and high-level summaries.
- **Enquiry Management**: Create, read, update, and delete customer enquiries seamlessly.
- **Status Tracking**: Transition enquiries through custom status pipelines (New, Contacted, Closed) directly from the dashboard.
- **Responsive Design**: Modern, mobile-first aesthetic powered by Tailwind CSS.

## 🛠️ Technology Stack

- **Frontend**: React.js (Vite), React Router, Tailwind CSS, Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ORM)

## 📦 Installation & Setup

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally or a MongoDB Atlas URI

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd business-enquiry-management
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/enquiry_management
JWT_SECRET=your_super_secret_key
```
Start the backend server:
```bash
npm run start
# For development: node server.js
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```
Start the frontend development server:
```bash
npm run dev
```
Access the application at `http://localhost:5173`.

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## 📄 License

Distributed under the MIT License.

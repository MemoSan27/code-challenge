# 🚗 Car Management Frontend

This project is a **frontend application** built to **consume the Car Management API**.  
It retrieves and displays vehicle data through a simple and clean user interface.

The goal of this project is to demonstrate API consumption, state handling, and component structure using modern React and Next.js.

---

## 📌 Features

- ✅ Consume Car Management API
- ✅ Retrieve and display vehicle list
- ✅ Filter vehicles by city (via API query)
- ✅ Loading and error states
- ✅ Clean and simple UI

---

## 🧱 Architecture & Approach

- **Client-side data fetching**
- Separation of UI and data logic
- Simple state management using React hooks
- Focus on readability and maintainability

> **Note:**  
> This frontend focuses only on data consumption.  
> Business logic and validations are handled by the backend.

---

## 🛠️ Tech Stack

- **Next.js (App Router)**
- **React**
- **TypeScript**
- **Fetch API**
- **CSS Modules**

---

---

## 🔌 API Integration

The frontend consumes the following endpoint:

GET /api/car?city=Culiacan

Example response:
{
"data": [
{
"id": "1",
"brand": "Toyota",
"model": "Corolla",
"price": 250000,
"status": "available",
"city": "Culiacan"
}
]
}

---

## ▶️ Installation & Running the Project

### Prerequisites

- **Node.js** v20 or higher
- **npm** or **yarn**
- Backend API running locally

---

### 💻 Frontend Installation (Next.js)

1. Clone the repository
   git clone <repository-url>
   cd frontend

2. Install dependencies
   npm install

3. Start the development server
   npm run dev

The application will be available at:
http://localhost:3001

---

## ⚠️ Important Notes

- Make sure the backend is running before starting the frontend
- API base URL is configured directly in the fetch request
- CORS must be enabled in the backend for local development

## 📌 Future Improvements

- Environment-based API URL configuration
- Pagination and sorting
- Improved UI/UX
- Error boundaries
- Server-side rendering or caching

---

## 👤 Author

**Guillermo Sandoval**  
Frontend / Full Stack Developer

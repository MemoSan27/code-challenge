# 🚗 Car Management API

This project provides a simple **vehicle management system** that allows users to **create and retrieve cars**.  
It was developed as part of a **technical challenge**, focusing on clean structure, readability, and scalability.

---

## 📌 Features

- ✅ Create vehicles
- ✅ Retrieve vehicle list
- ✅ Filter vehicles by city
- ✅ Basic loading and error handling
- ✅ Clean and scalable project structure

---

## 🧱 Architecture & Approach

- **API First** approach
- Clear separation of responsibilities (**controller / service**)
- Designed with scalability in mind
- Code focused on maintainability and clarity

> **Note:**  
> Due to time constraints, the domain logic is intentionally kept simple.  
> In a real-world scenario, it would be further separated into dedicated domain layers.

---

## 🛠️ Tech Stack

### Backend

- **Node.js**
- **NestJS**
- **TypeScript**
- **REST API**

---

## 🚘 Vehicle Model

interface Car {
id: string;
brand: string;
model: string;
price: number;
status: "available" | "sold";
city: string;
}

---

## 🔌 API Endpoints

### Create Vehicle

POST `/api/car`

Request Body:
{
"brand": "Toyota",
"model": "Corolla",
"price": 250000,
"status": "available",
"city": "Culiacan"
}

---

### Get Vehicles

GET `/api/car?city=Culiacan`

Response:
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
- (Optional) **Postman** for API testing

---

### 🔧 Backend Installation (NestJS)

1. Clone the repository
   git clone <repository-url>
   cd backend

2. Install dependencies
   npm install

3. Configure environment variables  
   Edit the configuration file:
   config/environment.ts

4. Start the development server
   npm run start:dev

The API will be available at:
http://localhost:3000

---

## 🧪 Testing

- API endpoints can be tested using **Postman**
- Manual testing via browser for GET requests
- Console logs available during development

---

## 📌 Future Improvements

- DTO validation with `class-validator`
- Database integration
- Authentication & authorization
- Pagination and sorting
- Unit and integration tests
- Proper domain layer separation

---

## 👤 Author

**Guillermo Sandoval**

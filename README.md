# Scalable Web App – Frontend Developer Intern Task

A full-stack web application built as part of the Frontend Developer Intern assignment. The project includes a responsive React/Next.js frontend, a Node.js/Express backend, JWT authentication, protected routes, CRUD functionality, and database integration.

---

## 🚀 Features

### **Frontend (React / Next.js)**

* Fully responsive UI (TailwindCSS)
* User authentication (Login / Register)
* Protected routes using JWT
* Dashboard view
* CRUD operations on sample entity (Tasks/Notes)
* Form validation (client + server)
* Logout workflow

### **Backend (Node.js / Express)**

* User authentication using JWT
* Password hashing with bcrypt
* CRUD REST APIs
* Middleware for authentication
* MongoDB database integration (Mongoose)
* Error handling & input validation

---

## 📂 Project Structure

```
Scalable_Web_App/
├── frontend/        # React or Next.js frontend
├── backend/         # Node.js/Express backend
└── README.md        # Project documentation
```

---

## 🛠️ Tech Stack

* **Frontend:** React/Next.js, TailwindCSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Auth:** JWT, bcrypt
* **Other:** Postman API collection

---

# 🧩 Setup Instructions

## **1️⃣ Clone the Repository**

```
git clone https://github.com/Amisha-0505/Scalable_Web_App.git
cd Scalable_Web_App
```

---

# 🔧 Backend Setup (Node.js / Express)

### **2️⃣ Go to Backend Folder**

```
cd backend
```

### **3️⃣ Install Dependencies**

```
npm install
```

### **4️⃣ Create .env File**

Create a `.env` file inside `backend/` with:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### **5️⃣ Start Backend Server**

```
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

# 🎨 Frontend Setup (React / Next.js)

### **6️⃣ Go to Frontend Folder**

```
cd ../frontend
```

### **7️⃣ Install Dependencies**

```
npm install
```

### **8️⃣ Create .env.local File**

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### **9️⃣ Run Frontend**

```
npm run dev
```

Frontend runs on:

```
http://localhost:3000
```

---

# 🔑 Authentication Flow

* User registers → password is hashed
* User logs in → receives JWT token
* Token stored in localStorage / httpOnly cookie
* Protected routes require valid token
* Backend validates token using middleware

---

# 📘 API Endpoints

### **Auth Routes**

```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
PUT  /api/auth/profile
```

### **CRUD Entity Routes (Tasks/Notes)**

```
POST   /api/tasks
GET    /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id
```

---

# 🧪 Postman Collection

A complete Postman collection is available in the repository under:

```
backend/postman_collection.json
```

Import it into Postman to test all APIs quickly.

---

# 📈 Scalability Notes

* Modular folder structure for easy scaling
* Reusable components, hooks, API utilities in frontend
* Backend structured using MVC pattern
* JWT-based auth can scale to microservices
* Environment variables manage dev/prod configurations
* Can integrate load balancers, caching layers (Redis), and CI/CD

---

# 📬 Contact

**Developer:** Amisha Shaw
**Phone:** 8100220121
**Email:** [amisha.shaw.21@aot.edu.in](mailto:amisha.shaw.21@aot.edu.in)

---

If you face any issues running the project, feel free to reach out!

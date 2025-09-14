# 🔐 User Authentication API with JWT

A simple **User Authentication & Authorization API** built with **Node.js, Express.js, MongoDB, and JWT**.  
Users can **register, login, and access protected routes** using a **Bearer Token**.

---

## 🚀 Features
- User Registration (with hashed password)
- User Login (with JWT generation)
- JWT-based Authentication & Authorization
- Protected route to get logged-in user details
- MVC project structure
- Environment variables with **dotenv**
- Request validation using **express-validator**

---

## 📂 Project Structure

src/
├── config/
│   └── db.js
├── controllers/
│   └── authController.js
├── middlewares/
│   └── authMiddleware.js
├── models/
│   └── user.js
├── routes/
│   └── authRoutes.js
|   └── userRoutes.js
├── index.js
├── .env
└── README.md


---

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/user-auth-api.git
   cd user-auth-api

2. **Install dependencies**

npm install

3. **Setup environment variables**
- PORT=5000
- MONGO_URI=your_mongodb_connection_string
- JWT_SECRET=your_secret_key
- JWT_EXPIRES_IN=1d

- **Start the server**

- npm run dev
Server runs at → http://localhost:5000
---

**🛠 API Endpoints 👤 Authentication**

` POST	/api/auth/register	Register new user	❌
` POST	/api/auth/login	Login user & get token	❌
` GET	/api/user/me	Get logged-in user info	✅

**🔑 Authentication Flow**

Register or login to get a JWT token.

Use the token in Postman/Frontend requests:

Authorization: Bearer <your_token>

**📦 Dependencies**

express – Web framework

mongoose – MongoDB ODM

dotenv – Environment variables

jsonwebtoken – JWT authentication

express-validator – Request validation

**🧪 Testing with Postman**

## Register

POST /api/auth/register
Body (JSON):

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}

## Login

POST /api/auth/login
Body (JSON):

{
  "email": "test@example.com",
  "password": "password123"
}


Response:

{
  "token": "your_jwt_token_here"
}

## Get User Info

GET /api/user/me
Headers:

Authorization: Bearer your_jwt_token_here


Response:

{
  "id": "user_id",
  "username": "testuser",
  "email": "test@example.com"
}
------

**📌 Notes**

## Make sure MongoDB is running locally or use MongoDB Atlas.

## Always use Bearer <token> format for authentication headers.

## Update .env with your real secrets before running in production.
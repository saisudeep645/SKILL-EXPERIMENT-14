# 🚀 HOW TO RUN THE APPLICATION

## 📍 Your Project Location
```
C:\Users\POLAMREDDYVENKATASAI\Documents\FULLSTACK EXPERIMENTS EXECUTION\EXPERIMENTS EXECUTION\SKILL EXPERIMENT-14
```

## 📂 Project Structure
```
SKILL EXPERIMENT-14/
├── backend/          ← Spring Boot (Java) code
│   ├── src/
│   │   └── main/
│   │       ├── java/com/fullstack/auth/
│   │       │   ├── AuthApplication.java
│   │       │   ├── controller/UserController.java
│   │       │   ├── model/User.java
│   │       │   ├── repository/UserRepository.java
│   │       │   ├── service/UserService.java
│   │       │   └── dto/
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
└── frontend/         ← React code
    ├── src/
    │   ├── components/
    │   │   ├── Register.js
    │   │   ├── Login.js
    │   │   ├── Home.js
    │   │   ├── Profile.js
    │   │   └── Navbar.js
    │   ├── services/
    │   │   └── authService.js
    │   ├── App.js
    │   └── App.css
    └── package.json
```

## ⚡ STEP-BY-STEP INSTRUCTIONS

### STEP 1: Start the Backend (Spring Boot)

**Open Terminal/Command Prompt #1:**

```bash
# Navigate to project directory
cd "C:\Users\POLAMREDDYVENKATASAI\Documents\FULLSTACK EXPERIMENTS EXECUTION\EXPERIMENTS EXECUTION\SKILL EXPERIMENT-14"

# Go to backend folder
cd backend

# Start Spring Boot server
mvn spring-boot:run
```

**Wait for this message:**
```
Started AuthApplication in X.XXX seconds
```

✅ Backend is now running on: **http://localhost:8080**

---

### STEP 2: Start the Frontend (React)

**Open NEW Terminal/Command Prompt #2:**

```bash
# Navigate to project directory
cd "C:\Users\POLAMREDDYVENKATASAI\Documents\FULLSTACK EXPERIMENTS EXECUTION\EXPERIMENTS EXECUTION\SKILL EXPERIMENT-14"

# Go to frontend folder
cd frontend

# Start React development server
npm start
```

**Browser will automatically open to:** **http://localhost:3000**

✅ Frontend is now running on: **http://localhost:3000**

---

## 🎯 TEST THE APPLICATION

1. **Register Page** - Create a new account
   - Enter username, email, password
   - Click "Register"

2. **Login Page** - Login with your credentials
   - Enter username and password
   - Click "Login"

3. **Home Page** - You'll see welcome message

4. **Profile Page** - Click "Profile" to see your details
   - User ID, Username, Email, Created Date

5. **Logout** - Click "Logout" button to exit

---

## 🛠️ TROUBLESHOOTING

### If Backend doesn't start:
```bash
# Make sure you're in the backend folder and Maven is installed
cd backend
mvn --version

# If Maven is not found, install it first
```

### If Frontend doesn't start:
```bash
# Make sure you're in the frontend folder and npm is installed
cd frontend
npm --version

# If packages are missing:
npm install
```

### If MySQL connection fails:
- Make sure MySQL service is running
- Database 'fullstack_auth_db' exists
- Check credentials in: backend/src/main/resources/application.properties

---

## 📱 APPLICATION URLS

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080/api
- **GitHub Repository:** https://github.com/saisudeep645/SKILL-EXPERIMENT-14.git

---

## 🔴 IMPORTANT NOTES

1. **ALWAYS start Backend FIRST, then Frontend**
2. **Keep both terminals open** while using the application
3. **Backend must be running** for login/register to work
4. **MySQL must be running** for backend to start

---

## 📊 API ENDPOINTS

- `POST http://localhost:8080/api/auth/register` - Register new user
- `POST http://localhost:8080/api/auth/login` - Login user
- `GET http://localhost:8080/api/users/{username}` - Get user profile

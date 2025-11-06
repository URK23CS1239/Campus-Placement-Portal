# Campus Placement & Internship App - Auth Demo
Contains a simple authentication system:
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React (Create React App style)

Steps:
1. Backend:
   - cd backend
   - copy .env.example -> .env and set MONGO_URI and JWT_SECRET
   - npm install
   - npm run dev
2. Frontend:
   - cd frontend
   - npm install
   - REACT_APP_API_URL=http://localhost:5000/api (optional)
   - npm start

Optional features to add: Forgot Password, Email verification, Role-based access.

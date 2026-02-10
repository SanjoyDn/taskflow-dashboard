# TaskFlow

A modern, secure task management web application built with Next.js and Express.js. TaskFlow provides a clean interface for managing tasks with full authentication and user management capabilities.

## Tech Stack

### Frontend
- **Next.js 14** (App Router) - React framework with server-side rendering
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## Architecture

### Frontend Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Protected dashboard routes
│   ├── login/             # Authentication pages
│   ├── register/
│   └── layout.tsx         # Root layout with AuthProvider
├── components/            # Reusable React components
│   ├── Navbar.tsx
│   └── ProtectedRoute.tsx
├── context/              # React context providers
│   └── AuthContext.tsx
├── services/             # API service layer
│   └── api.ts
└── styles/
    └── globals.css
```

### Backend Structure
```
backend/
├── config/               # Configuration files
│   └── database.js
├── controllers/         # Request handlers
│   ├── authController.js
│   ├── userController.js
│   └── taskController.js
├── middleware/          # Express middleware
│   ├── auth.js
│   └── errorHandler.js
├── models/              # Mongoose models
│   ├── User.js
│   └── Task.js
├── routes/              # API route definitions
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── taskRoutes.js
└── server.js            # Express server entry point
```

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Task Management**: Full CRUD operations for tasks
- **Task Filtering**: Filter tasks by status (pending/completed)
- **Task Search**: Search tasks by title
- **User Profile**: Update user information
- **Protected Routes**: Client and server-side route protection
- **Responsive Design**: Mobile-first responsive UI
- **Error Handling**: Comprehensive error handling and validation

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas (cluster already provisioned)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TaskFlow
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Environment Configuration**

   Create a `.env` file in the **backend** directory:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/taskflow
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   ```

   Create a `.env.local` file for Next.js in the project root:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

5. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```

6. **Start the frontend development server** (in a new terminal)
   ```bash
   npm run dev
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Overview

### Authentication Endpoints

#### POST `/api/auth/register`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt-token",
  "user": {
    "_id": "user-id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### POST `/api/auth/login`
Login with existing credentials.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt-token",
  "user": {
    "_id": "user-id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### User Endpoints

#### GET `/api/user/me`
Get current user information. Requires authentication.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "_id": "user-id",
  "name": "John Doe",
  "email": "john@example.com"
}
```

#### PUT `/api/user/me`
Update current user information. Requires authentication.

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

### Task Endpoints

All task endpoints require authentication.

#### GET `/api/tasks`
Get all tasks for the authenticated user.

**Response:**
```json
[
  {
    "_id": "task-id",
    "title": "Complete project",
    "description": "Finish the task management app",
    "status": "pending",
    "userId": "user-id",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### POST `/api/tasks`
Create a new task.

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description",
  "status": "pending"
}
```

#### PUT `/api/tasks/:id`
Update an existing task.

**Request Body:**
```json
{
  "title": "Updated Task",
  "description": "Updated description",
  "status": "completed"
}
```

#### DELETE `/api/tasks/:id`
Delete a task.

## Authentication Flow

1. User registers or logs in through the frontend
2. Backend validates credentials and returns a JWT token
3. Frontend stores the token in localStorage
4. All subsequent API requests include the token in the Authorization header
5. Backend middleware validates the token and attaches user information to the request
6. Protected routes check for authentication state and redirect if not authenticated

## Security Features

- **Password Hashing**: Passwords are hashed using bcrypt before storage
- **JWT Authentication**: Secure token-based authentication
- **Route Protection**: Both client and server-side route protection
- **Input Validation**: Server-side validation using express-validator
- **Error Handling**: Centralized error handling without exposing sensitive information
- **CORS Configuration**: Configured for secure cross-origin requests

## Production Considerations

### Environment Variables
- Use strong, randomly generated JWT secrets
- Use environment-specific MongoDB connection strings
- Configure CORS for production domains only

### Database
- Use MongoDB Atlas (or another managed MongoDB service)
- Configure proper indexes for performance
- Set up database backups

### Frontend
- Build optimized production bundle: `npm run build`
- Deploy to Vercel, Netlify, or similar platform
- Configure environment variables in deployment platform

### Backend
- Use process managers like PM2 for production
- Set up reverse proxy (nginx) for load balancing
- Implement rate limiting
- Add request logging and monitoring
- Use HTTPS in production

### Scaling Strategy

1. **Database**: 
   - Implement MongoDB sharding for large datasets
   - Add read replicas for read-heavy workloads
   - Use connection pooling

2. **Backend**:
   - Horizontal scaling with multiple server instances
   - Load balancing across instances
   - Implement caching layer (Redis) for frequently accessed data

3. **Frontend**:
   - CDN for static assets
   - Next.js static generation where applicable
   - Optimize bundle size and code splitting

4. **Monitoring**:
   - Application performance monitoring (APM)
   - Error tracking and logging
   - Database query optimization

## Development

### Running in Development Mode

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
npm run dev
```

### Building for Production

**Frontend:**
```bash
npm run build
npm start
```

**Backend:**
```bash
cd backend
npm start
```

## License

This project is proprietary software.


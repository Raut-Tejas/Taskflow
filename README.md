# TaskFlow – MERN Stack Task Management Application

## About the Project

TaskFlow is a task management web application built using the MERN stack.

The main purpose of this project is to help users manage their daily tasks in one place. Users can create tasks, view their tasks, update task details, and delete tasks.

This project is being developed as part of my Software Developer Intern practical assessment at Frigga Cloud.

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Other Tools
- Git and GitHub
- Visual Studio Code
- Postman
- Code0

## Features

### User Authentication
- User registration
- User login
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes

### Task Management
- Create new tasks
- View all tasks
- Update task details
- Change task status
- Set task priority
- Delete tasks
- Users can access only their own tasks

## Task Details

Each task contains the following information:

- Title
- Description
- Status (Pending, In Progress, Completed)
- Priority (Low, Medium, High)
- Creation date
- Updated date

## Project Structure

```text
TaskFlow/
│
├── client/
│   └── React frontend
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Backend API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all user tasks |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

All task APIs require a valid JWT Bearer Token.

## Backend Testing

I tested the backend APIs using Postman.

The following operations were successfully tested:

- Create Task – 201 Created
- Get Tasks – 200 OK
- Update Task – 200 OK
- Delete Task – 200 OK

I also tested authentication and protected task routes.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Raut-Tejas/TaskFlow.git
```

### 2. Open the Project

```bash
cd TaskFlow
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following variables:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own configuration. Do not upload your actual `.env` file to GitHub.

### 5. Start the Backend Server

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

The frontend development server will run at:

```text
http://localhost:5173
```

## Current Project Status

- Backend setup – Completed
- MongoDB connection – Completed
- User authentication APIs – Implemented
- JWT authentication – Implemented
- Task CRUD APIs – Completed and tested using Postman
- React frontend – In progress
- Frontend and backend integration – Pending
- Final testing and deployment – Pending

## What I Learned

While developing this project, I learned about:

- Building REST APIs using Express.js
- Connecting MongoDB with Mongoose
- Creating user authentication using JWT
- Hashing passwords using bcrypt
- Working with middleware
- Performing CRUD operations
- Testing APIs using Postman
- Managing project code using Git and GitHub
- Using Code0 during development

## Future Improvements

- Complete the React frontend.
- Build a user-friendly dashboard.
- Connect the frontend with backend APIs.
- Add task filtering and searching.
- Improve application design and responsiveness.
- Deploy the complete application online.

## Author

**Tejas Raut**

B.Sc. Computer Science Student

GitHub: https://github.com/Raut-Tejas

---

This project is developed for learning and practical software development experience.

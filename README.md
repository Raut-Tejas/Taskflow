# TaskFlow – MERN Stack Task Management Application

## 1. About the Project

TaskFlow is a full-stack task management web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application helps users organize and manage their daily tasks in one place. Users can register, log in, create tasks, view their tasks, update task details, manage task status and priority, and delete tasks.

TaskFlow was developed as part of the Software Developer Intern practical assessment at Frigga Cloud Labs.

## 2. Features and Functionality

### User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes.
- User-specific task access.

### Task Management
- Create new tasks.
- View personal tasks.
- Edit existing task details.
- Update task status.
- Set task priority.
- Delete tasks.
- Persist task changes in MongoDB.

### Task Information

Each task supports:
- Title
- Description
- Status: Pending, In Progress, Completed
- Priority: Low, Medium, High
- Creation date
- Updated date

### User Data Protection
- Passwords are hashed before storage.
- JWT authentication protects task APIs.
- Users can access only their own tasks through the authenticated backend.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Frontend tooling | Vite |
| API communication | Axios |
| UI icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Validation | Express Validator |
| Security middleware | Helmet, CORS |
| Development tools | VS Code, Git, GitHub, Postman, Code0 |

## 4. Application Architecture

TaskFlow follows a client-server architecture.

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controllers.
4. Authentication middleware verifies JWT tokens for protected routes.
5. Mongoose communicates with MongoDB.
6. The backend returns JSON responses to the frontend.

### Architecture Diagram

```text
                  USER
                    |
                    v
            REACT FRONTEND
             (Vite + Axios)
                    |
              HTTP Requests
                    |
                    v
            EXPRESS.JS SERVER
                    |
           +--------+--------+
           |                 |
           v                 v
       AUTH ROUTES       TASK ROUTES
           |                 |
           v                 v
     AUTH CONTROLLER    TASK CONTROLLER
           |                 |
           +--------+--------+
                    |
                    v
             AUTH MIDDLEWARE
                    |
                    v
                 MONGOOSE
                    |
                    v
                 MONGODB
```

### Project Folder Structure

```text
Taskflow/
|
|-- client/
|   |-- public/
|   |-- src/
|   |   |-- assets/
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- index.css
|   |   |-- main.jsx
|   |
|   |-- .env.example
|   |-- package.json
|   |-- package-lock.json
|   |-- vite.config.js
|
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- .env.example
|   |-- package.json
|   |-- package-lock.json
|   |-- server.js
|
|-- screenshots/
|   |-- login.webp
|   |-- register.webp
|   |-- dashboard.webp
|   |-- edit-task.webp
|
|-- demo/
|   |-- Taskflow-demo.mp4
|
|-- .gitignore
|-- README.md
```

## 5. Backend API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Task Management APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve authenticated user's tasks |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Task endpoints require a valid JWT Bearer token.

## 6. Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB Atlas account or MongoDB database
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Raut-Tejas/Taskflow.git
```

### Step 2: Open the Project

```bash
cd Taskflow
```

### Step 3: Configure the Backend

Navigate to the server directory:

```bash
cd server
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Replace the placeholder values with your own configuration.

**Important:** Never upload your actual `.env` file, MongoDB credentials, or JWT secret to GitHub.

### Step 4: Start the Backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Step 5: Configure the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install frontend dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` directory using `.env.example` as a reference.

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 6: Start the Frontend

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## 7. Testing and Verification

The application has undergone backend API testing and frontend verification.

### Backend Testing

Backend API operations were tested using Postman.

| Operation | Expected HTTP Status | Result |
|---|---|---|
| Create task | 201 Created | Passed |
| Retrieve tasks | 200 OK | Passed |
| Update task | 200 OK | Passed |
| Delete task | 200 OK | Passed |

Authentication and protected task routes were also tested.

### Frontend Testing

The following checks were completed:

- User registration and login workflows.
- Task creation and retrieval.
- Task editing and persistence after refresh.
- Task deletion.
- User-specific task access.
- Frontend lint verification.
- Production build verification.

### Build Verification

The following commands completed successfully:

```bash
npm run lint
npm run build
```

The production build completed successfully using Vite.

## 8. Screenshots and Demo

### Application Demo Video

Watch the TaskFlow application demonstration:

[▶ Watch TaskFlow Demo Video](demo/Taskflow-demo.mp4)

### Login Page

![TaskFlow Login](screenshots/login.webp)

### Registration Page

![TaskFlow Registration](screenshots/register.webp)

### Task Dashboard

![TaskFlow Dashboard](screenshots/dashboard.webp)

### Edit Task

![TaskFlow Edit Task](screenshots/edit-task.webp)

**Live Demo:** Pending deployment.

**GitHub Repository:** https://github.com/Raut-Tejas/Taskflow

## 9. AI Development Experience – Code0

Code0 was used as an AI development assistant during selected development activities.

The purpose was to improve development efficiency while independently reviewing, testing, and verifying the generated implementation.

### Code0 Development Activities

**Activity 1: Frontend Foundation**

- Used Code0 to assist with the React frontend development.
- Reviewed the generated components and application structure.
- Independently checked the frontend through the local development server.

**Activity 2: Task Editing Interface**

- Used Code0 to assist with implementing the task editing interface.
- Reviewed the changes and tested the edit workflow.
- Independently verified that updated task details persisted after refreshing the application.

**Activity 3: Frontend and Backend Integration**

- Used AI assistance during frontend development and API integration.
- Reviewed Axios service configuration and API request handling.
- Independently verified the frontend production build and backend API operations.

**Activity 4: Debugging and Configuration**

- Used AI assistance to identify configuration and development issues.
- Reviewed environment variable configuration and frontend API settings.
- Independently verified the backend MongoDB connection and application startup.

**Activity 5: Code Review and Repository Maintenance**

- Reviewed project structure and Git-tracked files.
- Removed unintended Code0-related files from the repository history.
- Independently checked Git status and verified that sensitive environment files were not tracked.

### Independent Verification

AI-generated suggestions were not accepted without review. Development work was verified through:

- Manual application testing.
- Postman API testing.
- MongoDB connection verification.
- Frontend lint and production build checks.
- Git repository inspection.

## 10. Current Project Status

| Component | Status |
|---|---|
| Backend setup | Completed |
| MongoDB integration | Completed |
| User authentication | Implemented and tested |
| JWT authentication | Implemented |
| Task CRUD APIs | Implemented and tested |
| React frontend | Implemented |
| Frontend-backend integration | Tested |
| Frontend lint | Passed |
| Production build | Passed |
| Deployment | Pending |
| Screenshots and demo video | Prepared locally; GitHub upload pending |

## 11. Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack MERN application development.
- Designing RESTful APIs using Express.js.
- MongoDB database integration using Mongoose.
- Implementing authentication using JWT.
- Password hashing using bcryptjs.
- Building reusable React components.
- Managing application state and API requests.
- Testing backend APIs using Postman.
- Debugging and validating application workflows.
- Version control using Git and GitHub.
- Using AI development tools while independently verifying results.

## 12. Future Improvements

- Deploy the application for public access.
- Add task search and filtering.
- Improve application security and token handling.
- Add automated backend and frontend tests.
- Improve application performance and user experience.

## Author

**Tejas Raut**

B.Sc. Computer Science Student

GitHub: https://github.com/Raut-Tejas

---

Developed as part of the Software Developer Intern practical assessment at Frigga Cloud Labs.

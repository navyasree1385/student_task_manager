# Student Task Manager

A full-stack web application built using the **MERN stack (MongoDB, Express.js, React.js and Node.js)** to manage students and their academic tasks.

The application provides a role-based system where administrators can manage student records and academic tasks, while students can log in to access their own information and tasks.

## Features

### 1. Dashboard
- View total students and tasks.
- Track pending and completed tasks.
- View tasks organised by status.
- Access features based on the logged-in user's role.

### 2. Student Management
- Add and manage student records.
- Store student ID, name, email, department and academic year.
- Search students by name, ID or email.
- Delete student records.
- Automatically unassign tasks when a student is deleted.
- Create student login accounts through the administrator.

### 3. Task Management
- Create tasks with titles and descriptions.
- Assign tasks to registered students.
- Set priorities: Low, Medium and High.
- Add due dates.
- Mark tasks as completed or move them back to To Do.
- Delete tasks.
- Search tasks by title or student name.
- Filter tasks by priority.

### 4. Authentication and Authorization
- Secure login for administrators and students.
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Admin-only access to student and task management operations.
- Students can access their own information and tasks.
- Students can update their own task completion status.
- Student accounts are created by administrators. Public registration is not available.

### 5. Validation and Error Handling
- Centralized request validation using Joi.
- Validation of request bodies and route parameters.
- Duplicate student record handling.
- Invalid ID and missing record handling.
- Centralized error-handling middleware.
- Standard JSON error responses.
- Restricted CORS configuration.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Joi | Request validation |
| CSS | User interface styling |
| Git and GitHub | Version control |
| Code0 | AI-assisted development |

## Project Architecture

The application follows a three-tier architecture.

1. **Frontend:** React manages the user interface, authentication state and API communication.
2. **Backend:** Node.js and Express handle API requests, authentication, authorization, validation and business logic.
3. **Database:** MongoDB stores student, task and user account information through Mongoose models.

### Application Flow

```text
             React Frontend
                   |
          Login / Dashboard
                   |
             API Requests
                   |
          Express.js Backend
                   |
       Authentication Middleware
                   |
       Role Authorization Middleware
                   |
        Validation Middleware (Joi)
                   |
          Controllers and Routes
                   |
             Mongoose Models
                   |
             MongoDB Atlas
```

## Project Structure

```text
student_task_manager/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── auth/
│   │   │   ├── AuthContext.jsx
│   │   │   ├── context.js
│   │   │   └── useAuth.js
│   │   │
│   │   ├── components/
│   │   │   └── Login.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── corsOptions.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   ├── authenticateToken.js
│   │   ├── authorizeRoles.js
│   │   ├── errorHandler.js
│   │   ├── restrictStudentTaskUpdate.js
│   │   ├── validateRequest.js
│   │   └── validateTaskStudent.js
│   │
│   ├── models/
│   │   ├── Student.js
│   │   ├── Task.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── scripts/
│   │   └── createAdmin.js
│   │
│   ├── tests/
│   │   └── api.test.js
│   │
│   ├── validation/
│   │   └── schemas.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone <https://github.com/navyasree1385/student_task_manager>
cd student_task_manager
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add the following configuration:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secure_secret_at_least_32_characters
JWT_EXPIRES_IN=1h
CLIENT_ORIGIN=http://localhost:5173
```

Replace the MongoDB placeholder with your own MongoDB Atlas connection string.


### 4. Create the Initial Admin Account

Admin accounts are provisioned through a setup script.

Temporarily add the following variables to `backend/.env`:

```env
ADMIN_NAME=Admin
ADMIN_EMAIL=your_email@example.com
ADMIN_PASSWORD=your_strong_password
```

Run:

```bash
npm run create-admin
```

The script connects to MongoDB and creates the initial administrator account. Passwords are hashed before storage.

After successful creation, remove the three temporary `ADMIN_*` variables from `.env`.

### 5. Start the Backend

From the backend directory:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

Expected output:

```text
MongoDB connected successfully!
Server running on http://localhost:5000
```

### 6. Install and Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

The application is now ready to use.

<img width="1342" height="750" alt="image" src="https://github.com/user-attachments/assets/c280d622-e7a8-4f29-9883-ec90d1c23fb1" />

<img width="1422" height="890" alt="image" src="https://github.com/user-attachments/assets/e807b0f2-b729-4c75-8166-134e83eb780a" />

<img width="1317" height="873" alt="image" src="https://github.com/user-attachments/assets/c279bca7-a9bb-433a-90ed-1fffc01ec90a" />


## REST API Endpoints

The backend exposes REST APIs for authentication, student management and task management.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Authenticate a user and obtain a JWT |

### Student Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve student records |
| POST | `/api/students` | Add a student |
| DELETE | `/api/students/:id` | Delete a student |

<img width="1213" height="855" alt="image" src="https://github.com/user-attachments/assets/06b5a0c4-6e9d-4124-9f9e-a236459e1554" />
<img width="1085" height="740" alt="image" src="https://github.com/user-attachments/assets/323ad809-55a6-4a92-84cb-2119616fe207" />


### Task Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update task completion |
| DELETE | `/api/tasks/:id` | Delete a task |

<img width="1130" height="897" alt="image" src="https://github.com/user-attachments/assets/028c378b-c282-4712-9bcd-79535dab8b19" />
<img width="1315" height="697" alt="image" src="https://github.com/user-attachments/assets/5ca8ebb2-68dd-41e8-acbe-78d8e26e14c0" />


### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend server availability |

Protected endpoints require authentication. Access is restricted according to the user's role.

## Database Models

### 1. Student Model

Stores student information:

- Student ID
- Name
- Email
- Department
- Academic year

Student ID and email are unique fields.

### 2. Task Model

Stores academic task information:

- Task title
- Description
- Priority
- Due date
- Completion status
- Assigned student reference

Tasks are associated with students using MongoDB ObjectId references.

### 3. User Model

Stores authentication information:

- Name
- Email
- Hashed password
- Role
- Student reference, where applicable

The two supported roles are:

- `admin`
- `student`

Student accounts are linked to existing student records.

## Authentication and Security

The application uses JWT-based authentication.

1. A user enters their email and password.
2. The backend verifies the credentials.
3. bcryptjs checks the submitted password against the stored password hash.
4. A JWT is issued after successful authentication.
5. The frontend uses the token for protected API requests.
6. Authentication and role middleware verify access before protected operations.

Additional security measures include:

- Password hashing.
- Role-based authorization.
- Request validation.
- Centralized error handling.
- Restricted CORS origins.
- Environment-based configuration.

Login tokens are stored in memory. Users must log in again after a full page reload.

## Role-Based Access

| Feature | Admin | Student |
|---|---|---|
| Login | Yes | Yes |
| Manage student records | Yes | No |
| Create student accounts | Yes | No |
| Manage tasks | Yes | No |
| View own tasks | Yes, through management | Yes |
| Update own task completion | Yes | Yes |
| Access other students' data | Admin management access | No |

## Testing

The application was tested using both automated tests and manual workflows.

### Automated Testing

The backend includes API integration tests using:

- Node.js test runner
- Supertest
- MongoDB Memory Server

The implementation reported by Code0 passed **11 out of 11 backend tests** using an isolated in-memory MongoDB database.

Frontend ESLint checks and production build were also reported successful.

### Manual Testing

The following workflows were verified during development:

| Test Case | Result |
|---|---|
| Admin login | Passed |
| Student login | Passed |
| Dashboard access | Passed |
| Add student | Passed |
| Create student login account | Passed |
| Add and assign task | Passed |
| Complete a task | Passed |
| Student-specific access | Passed |
| Role-based access restrictions | Passed |
| Logout and login again | Passed |
| Student and task management | Passed |

Existing student and task records were preserved during authentication implementation.

## Code0 AI-Assisted Development

Code0 VS Code Extension was used during the development of the Student Task Manager to understand the existing application, improve backend architecture, implement validation, add authentication and authorization, and support testing.

The following activities document how Code0 assisted in development and what was independently verified.

### Activity 1: Application Understanding and Architecture Analysis

- **How Code0 helped:** Used Code0 to analyse the existing MERN project and understand its frontend structure, backend architecture, MongoDB models, API routes, and student/task workflows.
- **Independent verification:** Reviewed the existing project files, followed the frontend-to-backend API flow, and checked how data was stored and retrieved from MongoDB.
- **Final outcome:** Gained a clear understanding of the application's architecture and identified areas for improvement.

### Activity 2: Backend Modularization

- **How Code0 helped:** Used Code0 to reorganize the Express backend by separating database configuration, routes, controllers, and error-handling middleware into dedicated files.
- **Independent verification:** Reviewed the newly created files, checked route connections, and started the backend to verify that MongoDB connected and the server ran successfully.
- **Final outcome:** Improved code organization and maintainability while preserving the existing API functionality.

### Activity 3: Input Validation and Error Handling

- **How Code0 helped:** Used Code0 to implement centralized request validation using Joi and consistent API error responses for invalid input, missing resources, duplicate records, and unauthorized requests.
- **Independent verification:** Tested application forms and API workflows with valid and invalid inputs and checked that appropriate responses were returned.
- **Final outcome:** Improved input validation, error handling, and API reliability.

### Activity 4: Authentication and Role-Based Authorization

- **How Code0 helped:** Used Code0 to implement JWT-based authentication, password hashing with bcryptjs, protected API routes, and role-based access for Admin and Student accounts.
- **Independent verification:** Created an admin account, logged in using both Admin and Student accounts, and checked that each role could access only its permitted features. Also verified logout and login workflows.
- **Final outcome:** Added secure login and role-based access control. Admins can manage students and tasks, while students have access to their permitted tasks and profile information.

### Activity 5: Testing and Debugging

- **How Code0 helped:** Used Code0 to assist with backend integration tests, identify potential issues, and verify the frontend and backend implementation.
- **Independent verification:** Reviewed the test results and manually tested the application, including login, student creation, student account creation, task creation, task completion, and role-based access.
- **Final outcome:** The application workflows were successfully tested, and the project was functioning as expected.

**Overall Contribution:** Code0 supported application analysis, implementation, refactoring, and testing. Its suggestions and changes were reviewed, and important application workflows were manually verified before considering the project complete.

**Independent verification:** The backend startup, admin account creation, admin login, student account creation, student login and role-based application workflows were tested during development.

## Current Limitations

- The application currently supports two task statuses: To Do and Completed.
- Login tokens are stored in memory, so users need to log in again after refreshing the application.
- Public student registration is not supported. Student accounts are created by administrators.
- Advanced task workflow and additional task statuses are not currently included.

## Future Enhancements

- Persistent authentication sessions.
- Task editing and reassignment.
- Additional task statuses.
- Pagination and server-side filtering.
- Improved deployment configuration.
- Additional automated frontend tests.

## Conclusion

The Student Task Manager demonstrates the development of a full-stack web application using the MERN stack.

It combines React-based frontend development, Express REST APIs, MongoDB database management, JWT authentication, role-based authorization and centralized validation.

The application provides a practical platform for managing student records and tracking academic tasks through separate administrator and student accounts.

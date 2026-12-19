# Student Task Manager

A full-stack web application built using the **MERN stack (MongoDB,
Express.js, React.js, and Node.js)** to help manage students and their
academic tasks in one place.

The application provides a simple dashboard where users can add
students, create and assign tasks, track task completion, and manage
academic work through an easy-to-use interface.

## Features

### Dashboard

-   View the total number of students and tasks.
-   Track pending and completed tasks.
-   View tasks organised by their status.

### Student Management

-   Add new students with their details.
-   View the list of registered students.
-   Search students by name, student ID, or email.
-   Delete student records.
-   Automatically unassign a student's tasks when that student is
    deleted.

### Task Management

-   Create tasks with a title and description.
-   Assign tasks to registered students.
-   Set task priorities: Low, Medium, or High.
-   Add due dates.
-   Mark tasks as completed or move them back to To Do.
-   Delete tasks.
-   Search tasks by title or student name.
-   Filter tasks by priority.

### User Interface

-   Clean dashboard layout.
-   Simple navigation between Dashboard, Students, and Tasks.
-   Clear task status and priority indicators.
-   User-friendly forms and error messages.

## Technologies Used

  Technology       Purpose
  ---------------- --------------------------------------------
  React.js         Frontend user interface
  Vite             Frontend development server and build tool
  Node.js          Backend runtime environment
  Express.js       REST API development
  MongoDB Atlas    Cloud database
  Mongoose         MongoDB object modelling
  JavaScript       Application development
  CSS              Styling and layout
  Git and GitHub   Version control

## Project Architecture

The application follows a three-tier architecture:

1.  **Frontend:** React handles the user interface and sends requests to
    the backend using the Fetch API.
2.  **Backend:** Node.js and Express.js process API requests, perform
    validation, and manage application logic.
3.  **Database:** MongoDB stores student and task information using
    Mongoose models.

## Project Structure

``` text
student_task_manager/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── studentController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validateObjectId.js
│   ├── models/
│   │   ├── Student.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── studentRoutes.js
│   │   └── taskRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following:

-   [Node.js](https://nodejs.org/)
-   [MongoDB
    Atlas](https://www.mongodb.com/products/platform/atlas-database)
-   [Visual Studio Code](https://code.visualstudio.com/)
-   Git (optional)

### 1. Clone the Repository

``` bash
git clone <your-github-repository-url>
cd student_task_manager
```

Replace `<your-github-repository-url>` with your repository URL.

### 2. Configure the Backend

Open a terminal in the project folder and run:

``` bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

``` env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your MongoDB Atlas connection string. Do
not upload your `.env` file or database credentials to GitHub.

### 3. Start the Backend Server

From the `backend` directory, run:

``` bash
npm start
```

Expected output:

``` text
MongoDB connected successfully!
Server running on http://localhost:5000
```

### 4. Install and Start the Frontend

Open a **second terminal** and run:

``` bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal, usually:

``` text
http://localhost:5173
```

The application should now be available in your browser.

## REST API Endpoints

### Student APIs

  Method   Endpoint              Description
  -------- --------------------- -----------------------
  GET      `/api/students`       Retrieve all students
  POST     `/api/students`       Add a new student
  DELETE   `/api/students/:id`   Delete a student

### Task APIs

  Method   Endpoint           Description
  -------- ------------------ -------------------------------
  GET      `/api/tasks`       Retrieve all tasks
  POST     `/api/tasks`       Create a new task
  PUT      `/api/tasks/:id`   Update task completion status
  DELETE   `/api/tasks/:id`   Delete a task

### Health Check

  Method   Endpoint   Description
  -------- ---------- ---------------------------------------------
  GET      `/`        Check whether the backend server is running

## Database Models

### Student Model

Stores: - Student ID - Name - Email - Department - Year

Student ID and email are unique fields.

### Task Model

Stores: - Task title - Description - Priority - Due date - Completion
status - Assigned student reference

A task can be associated with a student through a MongoDB ObjectId
reference.

## Validation and Error Handling

The backend includes: - Required-field validation. - Unique student ID
and email constraints. - Task priority validation. - MongoDB ObjectId
validation for ID-based routes. - Handling of duplicate student
records. - Handling of invalid IDs and missing records. - Centralised
backend error-handling middleware.

The frontend displays error messages when requests fail.

## Testing

The following workflows were manually tested during development:

  -----------------------------------------------------------------------
  Test Case                           Expected Result
  ----------------------------------- -----------------------------------
  Add a student                       Student is saved successfully

  Add a task                          Task is created successfully

  Assign a task                       Task is linked to the selected
                                      student

  Refresh the application             Existing data is retained

  Complete a task                     Task moves to Completed

  Undo completion                     Task returns to To Do

  Search students                     Matching students are displayed

  Search tasks                        Matching tasks are displayed

  Filter by priority                  Matching priority tasks are
                                      displayed

  Add duplicate student details       Duplicate record is rejected

  Delete a task                       Task is removed

  Delete a student                    Student is removed and related
                                      tasks become unassigned

  Submit an invalid ID                An appropriate error response is
                                      returned
  -----------------------------------------------------------------------

## Code0 AI-Assisted Development

Code0 was used as an AI development assistant during the project.

1.  **Project Architecture Analysis:** Used Code0 to understand the
    frontend, backend, database structure, and application workflow. The
    project structure and existing code were reviewed.
2.  **REST API Review:** Used Code0 to review the student and task API
    endpoints and their request-response flow.
3.  **MongoDB Integration Review:** Used Code0 to analyse Mongoose
    models, database connectivity, and relationships between students
    and tasks.
4.  **Validation and Error-Handling Review:** Used Code0 to identify
    possible validation gaps and error-handling improvements.
5.  **Backend Modularization:** Used Code0 to restructure the backend
    into separate configuration, controller, route, and middleware
    files. The backend startup and resulting project structure were
    independently checked.

Code0 supported code analysis, identifying improvements, and backend
restructuring. Application workflows were also manually checked during
development.

## Current Limitations

-   User authentication and role-based access are not implemented.
-   Tasks currently support two statuses: To Do and Completed.
-   Full task editing and student editing are not available.
-   Task pagination and server-side search are not implemented.
-   Automated tests have not yet been added.
-   The frontend API URL is configured for local development.

## Future Enhancements

-   Add user authentication and authorization.
-   Introduce task editing and reassignment.
-   Add more task status options.
-   Implement pagination and server-side filtering.
-   Add automated API and frontend tests.
-   Improve deployment support.

## Conclusion

The Student Task Manager demonstrates the development of a full-stack
web application using the MERN stack. It combines React-based frontend
development, Express REST APIs, and MongoDB database management to
provide a practical solution for organising students and tracking
academic tasks.

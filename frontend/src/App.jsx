
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";
const STUDENT_API_URL = "http://localhost:5000/api/students";

function App() {
  const [page, setPage] = useState("Dashboard");

  const [tasks, setTasks] = useState([]);
  const [students, setStudents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
    student: "",
  });

  const [studentForm, setStudentForm] = useState({
    studentId: "",
    name: "",
    email: "",
    department: "",
    year: "",
  });

  // Fetch tasks from the backend
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Unable to fetch tasks");

      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  };

  // Fetch students from the backend
  const fetchStudents = async () => {
    try {
      const response = await fetch(STUDENT_API_URL);
      if (!response.ok) throw new Error("Unable to fetch students");

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchTasks(), fetchStudents()]);
      setLoading(false);
    };

    loadData();
  }, []);

  // Add a new student
  const addStudent = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(STUDENT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentForm),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add student");
      }

      setStudents((prev) => [...prev, data]);
      setStudentForm({
        studentId: "",
        name: "",
        email: "",
        department: "",
        year: "",
      });
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete a student
  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(`${STUDENT_API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete student");
      }

      setStudents((prev) => prev.filter((student) => student._id !== id));
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  // Add a new task
  const addTask = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskForm),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add task");
      }

      setTasks((prev) => [data, ...prev]);
      setTaskForm({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
        student: "",
      });
    } catch (err) {
      setError(err.message);
    }
  };

  // Change task status
  const toggleTask = async (task) => {
    try {
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update task");
      }

      setTasks((prev) =>
        prev.map((item) =>
          item._id === task._id
            ? { ...data, student: item.student }
            : item
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete task");
      }

      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // Dashboard counts
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  // Search and priority filter
  const filteredTasks = tasks.filter((task) => {
    const studentName = task.student?.name || "";

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      studentName.toLowerCase().includes(search.toLowerCase());

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  const todoTasks = filteredTasks.filter((task) => !task.completed);
  const doneTasks = filteredTasks.filter((task) => task.completed);

  const formatDate = (date) => {
    if (!date) return "No due date";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const pageTitle =
    page === "Dashboard" ? "Dashboard" : page === "Students" ? "Students" : "Tasks";

  if (loading) {
    return <div className="loading-screen">Loading your dashboard...</div>;
  }

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-heading">
          <span className="sidebar-mark">S</span>
          <span>Student Task Manager</span>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <button
            className={page === "Dashboard" ? "nav-link active" : "nav-link"}
            onClick={() => setPage("Dashboard")}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className={page === "Students" ? "nav-link active" : "nav-link"}
            onClick={() => setPage("Students")}
          >
            <span>♙</span> Students
          </button>

          <button
            className={page === "Tasks" ? "nav-link active" : "nav-link"}
            onClick={() => setPage("Tasks")}
          >
            <span>☷</span> Tasks
          </button>
        </nav>

        <div className="sidebar-quick-add">
          <div className="quick-add-icon">＋</div>
          <h3>Manage your work</h3>
          <p>Keep students and tasks organised in one place.</p>
          <button onClick={() => setPage("Students")}>Add a student</button>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-bottom-icon">?</div>
          <div>
            <strong>Need help?</strong>
            <p>Manage your tasks easily.</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="topbar-date">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <h1>{pageTitle}</h1>
          </div>

          <div className="topbar-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search tasks or students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        {/* Dashboard */}
        {page === "Dashboard" && (
          <>
            <section className="welcome-section">
              <div>
                <h2>Your workspace</h2>
                <p>Here's an overview of your students and their tasks.</p>
              </div>
              <button className="primary-button" onClick={() => setPage("Tasks")}>
                ＋ Add task
              </button>
            </section>

            <section className="stats-grid">
              <div className="stat-card stat-purple">
                <div className="stat-icon">♙</div>
                <p>Total Students</p>
                <h2>{students.length}</h2>
                <span>Registered students</span>
              </div>

              <div className="stat-card stat-blue">
                <div className="stat-icon">▤</div>
                <p>Total Tasks</p>
                <h2>{totalTasks}</h2>
                <span>All assigned tasks</span>
              </div>

              <div className="stat-card stat-peach">
                <div className="stat-icon">◷</div>
                <p>To Do</p>
                <h2>{pendingTasks}</h2>
                <span>Tasks to complete</span>
              </div>

              <div className="stat-card stat-green">
                <div className="stat-icon">✓</div>
                <p>Completed</p>
                <h2>{completedTasks}</h2>
                <span>Tasks finished</span>
              </div>
            </section>

            <section className="board-section">
              <div className="section-heading">
                <div>
                  <h2>Task overview</h2>
                  <p>Track tasks from start to completion.</p>
                </div>

                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="filter-select"
                >
                  <option value="All">All priorities</option>
                  <option value="High">High priority</option>
                  <option value="Medium">Medium priority</option>
                  <option value="Low">Low priority</option>
                </select>
              </div>

              <div className="task-board">
                <div className="task-column todo-column">
                  <div className="column-heading">
                    <div>
                      <span className="status-dot todo-dot"></span>
                      <h3>To Do</h3>
                    </div>
                    <span className="task-count">{todoTasks.length}</span>
                  </div>

                  {todoTasks.length === 0 ? (
                    <p className="empty-state">No pending tasks.</p>
                  ) : (
                    todoTasks.map((task) => (
                      <TaskCard
                        key={task._id}
                        task={task}
                        formatDate={formatDate}
                        toggleTask={toggleTask}
                        deleteTask={deleteTask}
                      />
                    ))
                  )}

                  <button
                    className="add-task-link"
                    onClick={() => setPage("Tasks")}
                  >
                    ＋ Add task
                  </button>
                </div>

                <div className="task-column completed-column">
                  <div className="column-heading">
                    <div>
                      <span className="status-dot completed-dot"></span>
                      <h3>Completed</h3>
                    </div>
                    <span className="task-count">{doneTasks.length}</span>
                  </div>

                  {doneTasks.length === 0 ? (
                    <p className="empty-state">No completed tasks yet.</p>
                  ) : (
                    doneTasks.map((task) => (
                      <TaskCard
                        key={task._id}
                        task={task}
                        formatDate={formatDate}
                        toggleTask={toggleTask}
                        deleteTask={deleteTask}
                      />
                    ))
                  )}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Students page */}
        {page === "Students" && (
          <section className="management-section">
            <div className="section-heading">
              <div>
                <h2>Student directory</h2>
                <p>Add and manage registered students.</p>
              </div>
              <span className="total-label">{students.length} students</span>
            </div>

            <div className="form-card">
              <h3>Add new student</h3>

              <form onSubmit={addStudent} className="input-grid">
                <input
                  placeholder="Student ID"
                  value={studentForm.studentId}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, studentId: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Student name"
                  value={studentForm.name}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, name: e.target.value })
                  }
                  required
                />

                <input
                  type="email"
                  placeholder="Email address"
                  value={studentForm.email}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, email: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Department"
                  value={studentForm.department}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, department: e.target.value })
                  }
                  required
                />

                <select
                  value={studentForm.year}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, year: e.target.value })
                  }
                  required
                >
                  <option value="">Select year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>

                <button type="submit" className="primary-button">
                  ＋ Add student
                </button>
              </form>
            </div>

            <div className="table-card">
              <h3>All students</h3>

              {students.length === 0 ? (
                <p className="empty-state">No students added yet.</p>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Student ID</th>
                        <th>Department</th>
                        <th>Year</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students
                        .filter((student) =>
                          `${student.name} ${student.studentId} ${student.email}`
                            .toLowerCase()
                            .includes(search.toLowerCase())
                        )
                        .map((student) => (
                          <tr key={student._id}>
                            <td>
                              <strong>{student.name}</strong>
                              <small>{student.email}</small>
                            </td>
                            <td>{student.studentId}</td>
                            <td>{student.department}</td>
                            <td>{student.year}</td>
                            <td>
                              <button
                                className="delete-button"
                                onClick={() => deleteStudent(student._id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Tasks page */}
        {page === "Tasks" && (
          <section className="management-section">
            <div className="section-heading">
              <div>
                <h2>Task management</h2>
                <p>Create, assign, and track student tasks.</p>
              </div>
              <span className="total-label">{tasks.length} tasks</span>
            </div>

            <div className="form-card">
              <h3>Create a new task</h3>

              <form onSubmit={addTask} className="input-grid">
                <input
                  placeholder="Task title"
                  value={taskForm.title}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, title: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Description"
                  value={taskForm.description}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, description: e.target.value })
                  }
                />

                <select
                  value={taskForm.priority}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, priority: e.target.value })
                  }
                >
                  <option value="Low">Low priority</option>
                  <option value="Medium">Medium priority</option>
                  <option value="High">High priority</option>
                </select>

                <input
                  type="date"
                  value={taskForm.dueDate}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, dueDate: e.target.value })
                  }
                />

                <select
                  value={taskForm.student}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, student: e.target.value })
                  }
                >
                  <option value="">Unassigned</option>
                  {students.map((student) => (
                    <option key={student._id} value={student._id}>
                      {student.name} ({student.studentId})
                    </option>
                  ))}
                </select>

                <button type="submit" className="primary-button">
                  ＋ Create task
                </button>
              </form>
            </div>

            <div className="table-card">
              <div className="section-heading table-heading">
                <h3>All tasks</h3>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="filter-select"
                >
                  <option value="All">All priorities</option>
                  <option value="High">High priority</option>
                  <option value="Medium">Medium priority</option>
                  <option value="Low">Low priority</option>
                </select>
              </div>

              {filteredTasks.length === 0 ? (
                <p className="empty-state">No tasks found.</p>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Task</th>
                        <th>Assigned student</th>
                        <th>Priority</th>
                        <th>Due date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTasks.map((task) => (
                        <tr key={task._id}>
                          <td>
                            <strong>{task.title}</strong>
                            <small>{task.description || "No description"}</small>
                          </td>
                          <td>
                            {task.student?.name || "Unassigned"}
                          </td>
                          <td>
                            <span className={`priority-badge ${task.priority?.toLowerCase()}`}>
                              {task.priority}
                            </span>
                          </td>
                          <td>{formatDate(task.dueDate)}</td>
                          <td>
                            <span
                              className={
                                task.completed
                                  ? "status-badge completed-badge"
                                  : "status-badge todo-badge"
                              }
                            >
                              {task.completed ? "Completed" : "To Do"}
                            </span>
                          </td>
                          <td>
                            <div className="action-buttons">
                              <button
                                className="complete-button"
                                onClick={() => toggleTask(task)}
                              >
                                {task.completed ? "Undo" : "Complete"}
                              </button>
                              <button
                                className="delete-button"
                                onClick={() => deleteTask(task._id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

// Reusable task card
function TaskCard({ task, formatDate, toggleTask, deleteTask }) {
  return (
    <article className={`task-card ${task.completed ? "task-done" : ""}`}>
      <div className="task-card-top">
        <span className={`priority-badge ${task.priority?.toLowerCase()}`}>
          {task.priority}
        </span>
        <button
          className="more-button"
          title="Delete task"
          onClick={() => deleteTask(task._id)}
        >
          ×
        </button>
      </div>

      <h4>{task.title}</h4>
      {task.description && <p>{task.description}</p>}

      <div className="task-card-info">
        <span>♙ {task.student?.name || "Unassigned"}</span>
        <span>◷ {formatDate(task.dueDate)}</span>
      </div>

      <button
        className={task.completed ? "card-action undo-action" : "card-action"}
        onClick={() => toggleTask(task)}
      >
        {task.completed ? "↶ Move to To Do" : "✓ Mark completed"}
      </button>
    </article>
  );
}

export default App;

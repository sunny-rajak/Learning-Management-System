# Learning Management System (LMS) - MERN Stack

A comprehensive, full-stack Learning Management System built with the MERN (MongoDB, Express, React, Node.js) stack. This application provides distinct roles for Students and Instructors, creating a functional platform for online education.

## Live Demo Links

-   **Frontend (Vercel):** `https://learning-management-system-virid-five.vercel.app/`
-   **Backend (Render):** `https://lms-backend-sunny.onrender.com`

---

## Key Features

### Student Features

-   **Secure Authentication:** Students can register and log in securely.
-   **Course Catalog:** View a homepage with all available courses.
-   **Course Enrollment:** Ability to enroll in and unenroll from courses.
-   **Personal Dashboard:** A dedicated dashboard to view all enrolled courses.
-   **Course Progression:** View course content (modules and lessons) and track progress.

### Instructor Features

-   **Secure & Role-Based Access:** Instructors have a separate role with elevated privileges.
-   **Course Management (CRUD):** Full ability to Create, Read, Update, and Delete the courses they own.
-   **Instructor Dashboard:** A central hub to view and manage all their created courses.
-   **Student Analytics:** View a roster of enrolled students for each course, including their name, email, and progress percentage.
-   **At-a-Glance Metrics:** The dashboard displays the total number of enrollments for each course.

---

## Tech Stack

-   **Frontend:** React (Vite), React Router, Axios
-   **Backend:** Node.js, Express.js
-   **Database:** MongoDB (with Mongoose)
-   **Authentication:** JSON Web Tokens (JWT), bcrypt.js for password hashing
-   **Deployment:**
    -   Frontend deployed on **Vercel**.
    -   Backend deployed on **Render**.
    -   Database hosted on **MongoDB Atlas**.

---

## ER Diagram

The following diagram illustrates the database schema and the relationships between the User, Course, Module, and Enrollment entities.

![LMS ER Diagram](er-diagram.png)

---

## Architecture Overview

### Client-Server Model

The application is built on a modern client-server architecture.

-   The **Client (Frontend)** is a Single Page Application (SPA) built with React. It is responsible for all user interface rendering and interactions.
-   The **Server (Backend)** is a RESTful API built with Node.js and Express. It handles all business logic, database interactions, and user authentication.

### REST API

Communication between the client and server happens via a set of defined REST API endpoints. The API is stateless, with user authentication managed by sending a JWT in the `Authorization` header of each protected request.

### Database Schema

The database consists of four main collections:

1.  **Users:** Stores user information, including their role (student or instructor).
2.  **Courses:** Stores course details and contains a reference to the instructor (a User).
3.  **Modules:** Stores module and lesson content, with each module belonging to a single Course.
4.  **Enrollments:** A joining collection that links a Student (User) to a Course, and stores their progress.

---

## Local Development Setup

To run this project on your local machine, follow these steps:

### Prerequisites

-   Node.js (v16 or later)
-   npm
-   A local or cloud instance of MongoDB

### Setup Instructions

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/sunny-rajak/Learning-Management-System
    cd Learning-Management-System
    ```

2.  **Setup the Backend:**

    ```bash
    cd server
    npm install
    ```

    Create a `.env` file in the `server` directory and add the following variables:

    ```
    MONGO_URI=[YOUR MONGODB CONNECTION STRING]
    JWT_SECRET=[YOUR JWT SECRET KEY]
    PORT=5000
    ```

    Run the seed script to populate the database with initial data:

    ```bash
    npm run seed
    ```

    Start the backend server:

    ```bash
    npm run dev
    ```

3.  **Setup the Frontend:**
    Open a new terminal.

    ```bash
    cd client
    npm install
    ```

    Create a `.env` file in the `client` directory and add the following:
    `   VITE_API_BASE_URL=http://localhost:5000/api`
    Start the frontend development server:

    ```bash
    npm run dev
    ```

    The application should now be running, with the frontend at `http://localhost:5173` (or another port) and the backend at `http://localhost:5000`.

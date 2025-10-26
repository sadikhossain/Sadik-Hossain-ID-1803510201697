import React from 'react';
import './CSS/Dashboard.css'; 


const Header = ({ studentName, onLogout }) => (
    <header className="dashboard-header">
        <div className="header-content">
            <h1>Welcome, {studentName}!</h1>
            <button className="logout-button" onClick={onLogout}>
                Logout 🚪
            </button>
        </div>
    </header>
);

const Card = ({ title, children }) => (
    <div className="dashboard-card">
        <h2>{title}</h2>
        {children}
    </div>
);

const CourseList = ({ courses }) => (
    <Card title="My Courses">
        <ul>
            {courses.map(course => (
                <li key={course.id}>{course.name} - Grade: {course.grade}</li>
            ))}
        </ul>
    </Card>
);

const UpcomingAssignments = ({ assignments }) => (
    <Card title="Upcoming Assignments">
        <ul>
            {assignments.map(assignment => (
                <li key={assignment.id}>
                    {assignment.name} - Due: {assignment.dueDate}
                </li>
            ))}
        </ul>
    </Card>
);

const Announcements = ({ announcements }) => (
    <Card title="Announcements">
        <ul>
            {announcements.map(announcement => (
                <li key={announcement.id}>{announcement.message}</li>
            ))}
        </ul>
    </Card>
);

// --- MODIFIED StudentDashboard Component to define the logout logic ---
const StudentDashboard = () => {
    // Sample data - in a real application, this would come from an API
    const studentData = {
        name: "Jane Doe",
        courses: [
            { id: 1, name: "Introduction to Computer Science", grade: "A" },
            { id: 2, name: "Calculus I", grade: "B+" },
            { id: 3, name: "English Literature", grade: "A-" },
        ],
        assignments: [
            { id: 1, name: "CS Project Phase 1", dueDate: "2025-11-10" },
            { id: 2, name: "Calc Homework Chapter 5", dueDate: "2025-11-15" },
        ],
        announcements: [
            { id: 1, message: "Midterm exams rescheduled for next week." },
            { id: 2, message: "Library will be closed on Friday." },
        ],
    };

    // --- 1. Define the Logout Function ---
    const handleLogout = () => {
        // Remove the JWT token or any other authentication data
        localStorage.removeItem('jwtToken');

        // In a real application, you would also redirect the user to the login page
        // Example (if using React Router):
        // navigate('/login'); 

        // For this example, we'll just log a message.
        console.log("User logged out! Token removed.");

        // You might need to refresh the page or change a global state here 
        // to force the application to show the login screen.
    };

    return (
        <div className="student-dashboard">
            {/* --- 2. Pass the logout function as a prop to Header --- */}
            <Header
                studentName={studentData.name}
                onLogout={handleLogout} // New prop
            />
            <main className="dashboard-content">
                <CourseList courses={studentData.courses} />
                <UpcomingAssignments assignments={studentData.assignments} />
                <Announcements announcements={studentData.announcements} />
            </main>
        </div>
    );
};

export default StudentDashboard;
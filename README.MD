Student Portal Application Development
This document outlines the external APIs required for the Student Portal application and the initial set of development tasks.

The following endpoints are hosted on the base URL http://puc.ac.bd:8016/api/

Project Implementation Tasks

The following is the initial checklist for the frontend application development:

Implement Login Functionality: Develop the login component to handle user input, call the student_login API, and store the resulting JWT token securely for subsequent API calls.

Fetch Authenticated User Info: Use the stored JWT token to call the get_auth API and retrieve the user's details immediately after a successful login. This data will populate the dashboard.

Build Dashboard UI: Design and implement the main application dashboard, focusing on user experience, responsiveness, and presenting the fetched user information clearly.

Follow Modular Architecture: Structure the application code using a modular approach (e.g., components, services, pages) to ensure maintainability, scalability, and separation of concerns.
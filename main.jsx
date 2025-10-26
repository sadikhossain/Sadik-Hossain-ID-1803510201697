import { createRoot } from 'react-dom/client'
import api from './JavaScript/api'; 
import StudentDashboard from './dashboard';
import StudentLogin from './login';

function Student() {
  return (
    <>
        <h2>I am a Sadik Hossain!</h2><StudentLogin />
        <p>Student Dashboard</p><StudentDashboard />
    </>
  );
}


createRoot(document.getElementById('root')).render(
  <Student />
);
import { createRoot } from 'react-dom/client'

function Login(){
    <>
        <div class="login-container">
        <h2>Login</h2>
        <form action="#" method="post">
            <div class="form-group">
                <label for="username">Username:</label>
                <input type="text" id="username" name="username" required/>
            </div>
            <div class="form-group">
                <label for="password">Password:</label>
                <input type="password" id="password" name="password" required/>
            </div>
            <button type="submit">Log In</button>
        </form>
    </div>
    </>
}

export default StudentLogin;
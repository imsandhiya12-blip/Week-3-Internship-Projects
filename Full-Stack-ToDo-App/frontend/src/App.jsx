
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
    return (
        <BrowserRouter>
            <div>
                <h1>My To-Do Application</h1>

                <nav>
                    <Link to="/login">Login</Link>
                    {" | "}
                    <Link to="/register">Register</Link>
                    {" | "}
                    <Link to="/dashboard">Dashboard</Link>
                </nav>

                <hr />

                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;

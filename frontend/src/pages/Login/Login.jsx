import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const loginUser = async () => {
        try {
            const res = await api.post("/auth/login", {
                email,
                password
            });
             console.log("Login Response:", res.data);

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            navigate("/dashboard");
            // Save JWT Token
            localStorage.setItem("token", res.data.token);
            // Save User Details
            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );
            // Redirect to Dashboard
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            alert(
                err.response?.data?.message ||
                err.message ||
                "Login Failed"
            );
        }
    };
    return (
        <div className="container vh-100 d-flex justify-content-center align-items-center">
            <div className="card shadow p-4" style={{ width: "400px" }}>
                <h2 className="text-center mb-4">
                    Office Management System
                </h2>
                <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    className="btn btn-primary w-100"
                    onClick={loginUser}
                >
                    Login
                </button>
            </div>
        </div>
    );
}
// http://localhost:5000/api/auth/login
export default Login;
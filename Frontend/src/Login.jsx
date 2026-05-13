import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!email || !password || (isRegister && !name)) {
            setError("All fields required");
            return;
        }

        setLoading(true);
        setError("");

        const url = isRegister
            ? "http://localhost:8080/api/auth/register"
            : "http://localhost:8080/api/auth/login";

        const body = isRegister ? { name, email, password } : { email, password };

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });

            const res = await response.json();

            if (res.error) {
                setError(res.error);
            } else {
                localStorage.setItem("token", res.token);
                localStorage.setItem("user", JSON.stringify(res.user));
                onLogin(res.user); // ✅ tell App.jsx user is logged in
            }
        } catch (err) {
            setError("Something went wrong");
        }

        setLoading(false);
    };

    return (
    <div className="loginPage">
        <div className="loginBox">
            <div className="loginHeader">
                <div className="loginIcon">
                    <i className="fa-solid fa-user"></i>
                </div>
                <h2>Welcome to Apnai</h2>
                <p>{isRegister ? "Create your account" : "Sign in to your account"}</p>
            </div>

            <div className="loginFields">
                {isRegister && (
                    <div>
                        <label>Name</label>
                        <div className="inputWrapper">
                            <input type="text" placeholder="Your name" value={name}
                                onChange={(e) => setName(e.target.value)} />
                        </div>
                    </div>
                )}
                <div>
                    <label>Email</label>
                    <div className="inputWrapper">
                        <input type="email" placeholder="you@example.com" value={email}
                            onChange={(e) => setEmail(e.target.value)} />
                    </div>
                </div>
                <div>
                    <label>Password</label>
                    <div className="inputWrapper">
                        <input type="password" placeholder="••••••••" value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" ? handleSubmit() : null} />
                    </div>
                </div>

                {error && <p className="loginError">{error}</p>}

                <button className="loginBtn" onClick={handleSubmit} disabled={loading}>
                    {loading ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
                </button>
            </div>

            <p className="loginSwitch">
                {isRegister ? "Already have an account?" : "Don't have an account?"}
                <span onClick={() => { setIsRegister(!isRegister); setError(""); }}>
                    {isRegister ? " Sign in" : " Register"}
                </span>
            </p>
        </div>
    </div>
);
}

export default Login;
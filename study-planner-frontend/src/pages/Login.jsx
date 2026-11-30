import {useState, useContext} from "react";
import {useNavigate} from "react-router-dom";
import {AuthContext} from "../context/AuthContext";

import "./Login.css";

const Login = () => {
    const {login} = useContext(AuthContext);
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: "",
    });

    const [error, setError] = useState("");

    const submit = async (event) => {
        event.preventDefault();
        try {
            const res = await fetch("http://localhost:3000/api/users/login", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok || !data.token) {
                throw new Error("Failed to login");

            }


            login(data.token);


            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
            console.log(err);
        }
    };

    return (
        <div className={"login-page"}>
            <section className="login-card">
                <h1>Login</h1>
                <p className={"login-intro"}>Welcome back! Please login to your account.</p>
                <form onSubmit={submit}>
                    <label htmlFor={"username"}>Username</label>
                    <input
                        id="username"
                        type="text"
                        placeholder="Please enter your username"
                        value={form.username}
                        onChange={(e) => setForm({...form, username: e.target.value})}
                        required
                    />
                    <br/>
                    <label htmlFor={"password"}>Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Please enter your password"
                        autoComplete={"current-password"}
                        value={form.password}
                        onChange={(e) => setForm({...form, password: e.target.value})}
                        required
                    />
                    <br/>
                    {error && <p className={"login-error"} role={"alert"}>{error}</p>}
                    <button type="submit">Login</button>
                </form>

                <p className={"register-prompt"}>
                    Don’t have an account?
                    <button type="button" onClick={() => navigate("/register")}>Register</button>
                </p>
            </section>
        </div>
    );
};

export default Login;

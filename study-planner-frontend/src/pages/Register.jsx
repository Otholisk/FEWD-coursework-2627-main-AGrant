import {useState} from "react";
import {useNavigate} from "react-router-dom";

import "./Register.css";

const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: "",
    });

    const [error, setError] = useState("");

    const submit = async (event) => {
        event.preventDefault();
        try {
            const res = await fetch("http://localhost:3000/api/users/register", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Registration failed");
            }

            // ✅ Redirect to login after successful registration
            navigate("/");
        } catch (err) {
            setError(err.message);
            console.log(err);
        }
    };

    return (
        <div className="register-page">
            <section className="register-card">
                <h1>Create an Account</h1>
                <p className="register-intro">Join us! Please fill in the details below to create your account.</p>

                <form onSubmit={submit}>
                    <label htmlFor="register-username">Username</label>
                    <input
						id="register-username"
						type="text"
                        placeholder="Enter your username"
                        value={form.username}
                        onChange={(e) => setForm({...form, username: e.target.value})}
						required
					/>
					<br/>
                    <label htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
						type="password"
						placeholder="Enter your password"
                        autoComplete="new-password"
						value={form.password}
						onChange={(e) => setForm({...form, password: e.target.value})}
						required
					/>
                    {error && <p className={"register-error"} role={"alert"}>{error}</p>}
					<br/>
					<button type="submit">Register</button>
				</form>

				<p className={"login-prompt"}>
					Already have an account?
					<button onClick={() => navigate("/")}>Go to Login</button>
				</p>
            </section>
        </div>
    );
};

export default Register;

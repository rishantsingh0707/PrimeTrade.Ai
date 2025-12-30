import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";
import "../css/Login.css"; // External CSS file for styling

export default function Login() {
    const login = useAuthStore((s) => s.login);
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await login(form);
            toast.success("Logged in successfully");
            navigate("/dashboard");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Invalid credentials"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container min-h-screen flex items-center justify-center bg-base-200">
            <div className="login-card card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="login-title text-2xl font-bold text-center">
                        Welcome Back
                    </h2>
                    <p className="login-subtitle text-center">
                        Please log in to continue
                    </p>

                    <form onSubmit={submit} className="login-form space-y-4 mt-4">
                        <input
                            name="email"
                            type="email"
                            className="login-input input input-bordered w-full"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="password"
                            type="password"
                            className="login-input input input-bordered w-full"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />

                        <button
                            className={`login-button btn btn-primary w-full ${loading ? "loading" : ""
                                }`}
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Login"}

                        </button>
                        <p className="text-center text-sm mt-4">
                            Don't have an account?{" "}
                            <Link to="/register" className="link link-primary underline">
                                Register
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}

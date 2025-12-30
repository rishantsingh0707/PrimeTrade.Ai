import { useState } from "react";
import api from "../lib/api";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import "../css/Register.css"; // External CSS file for styling

export default function Register() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "user",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post("/auth/register", form);
            toast.success("Account created successfully");
            navigate("/login");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
            <div className="register-card w-full max-w-2xl bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="register-title text-2xl font-bold text-center">
                        Create Account
                    </h2>
                    <p className="register-subtitle text-center">
                        Join us and get started!
                    </p>

                    <form onSubmit={submit} className="register-form space-y-4 mt-4">
                        <input
                            name="name"
                            className="register-input input input-bordered w-full"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="email"
                            type="email"
                            className="register-input input input-bordered w-full"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="password"
                            type="password"
                            className="register-input input input-bordered w-full"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="confirmPassword"
                            type="password"
                            className="register-input input input-bordered w-full"
                            placeholder="Confirm Password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="role"
                            className="register-input select select-bordered w-full"
                            value={form.role}
                            onChange={handleChange}
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>

                        <button
                            className={`register-button btn btn-primary w-full ${loading ? "loading" : ""
                                }`}
                            disabled={loading}
                        >
                            {loading ? "Creating..." : "Register"}
                        </button>
                        <p className="register-footer text-center text-sm mt-4">
                            Already have an account?{" "}
                            <Link to="/login" className="link link-primary">
                                Login
                            </Link>
                        </p>
                    </form>

                </div>
            </div>
        </div>
    );
}

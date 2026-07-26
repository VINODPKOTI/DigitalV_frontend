import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {toast} from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";

function Login() {
const [form, setForm] = useState({
  email: "",
  password: "",
});

const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);               // ✅ CALL CONTEXT
      toast.success("Login successful!");
    } catch (error) {

              const status = error.response?.status;

              switch (status) {
                case 400:
                  toast.error(error.response.data.message);
                  break;

                case 401:
                  toast.error(error.response.data.message);
                  navigate("/login");
                  break;

                case 403:
                  toast.error("Access denied");
                  break;

                case 404:
                  toast.error("Resource not found");
                  break;

                case 409:
                  toast.error(error.response.data.message);
                  break;

                case 500:
                  toast.error("Server error");
                  break;

                default:
                  toast.error("Something went wrong");
              }
            }
  };

  // ✅ NAVIGATE ONLY WHEN AUTH STATE IS TRUE
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white p-6 rounded shadow"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 ">Email</label>
          <input
            type="email"
            name="email"
           value={form.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
      <Link to="/register" className="absolute top-4 right-4 text-blue-600">
        Don't have an account? Register
      </Link>
    </div>
  );
}

export default Login;




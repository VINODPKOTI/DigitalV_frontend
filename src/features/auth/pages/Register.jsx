import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerApi } from "../services/auth.api";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Register() {
    const [form, setForm] = useState({
      username: "",
      email: "",
      password: "",
    });
      const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerApi(form);
      toast.success("Registered successfully! Please login.");
      navigate("/login");
    } 
    catch (error) 
    {
          if (error.response?.status === 409) {
            toast.error(error.response.data.message);
            return;
          }
          if (error.response?.status === 400) {
            const errors = error.response.data.errors;
            Object.values(errors).forEach(messages => {
              messages.forEach(message => {
                toast.error(message);
              });
            });
            return;
          }
          toast.error("Something went wrong");
      }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-96"
      >
        <h2 className="text-xl font-bold mb-4 text-center">
          Register
        </h2>

            <input
              name="username"
              placeholder="Username"
              onChange={handleChange}
              className="w-full border p-2 mb-3 rounded"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full border p-2 mb-3 rounded"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full border p-2 mb-3 rounded"
            />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Register
        </button>
      </form>
      <Link to="/login" className="absolute top-4 right-4 text-blue-600">
        Already have an account? Login
      </Link> 
    </div>
  );
}

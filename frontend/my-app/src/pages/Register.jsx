import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    monthlyAllowance: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
  e.preventDefault();

  try {
    const data = await registerUser(formData);

    localStorage.setItem(
      "user",
      JSON.stringify(data)
    );

    navigate("/");

  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Registration Failed"
    );
  }
};

  return (
    <div className="min-h-screen flex justify-center items-center bg-black text-white font-mono">
      <form
        onSubmit={submitHandler}
        className="w-112.5 bg-zinc-900 border border-pink-500/30 p-8 rounded-2xl shadow-2xl"
      >
        <h1 className="text-4xl font-bold text-center text-pink-500 mb-2">
          Create Account
        </h1>

        <p className="text-center text-zinc-400 mb-8">
          Start Managing Your Expenses
        </p>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded-lg mb-4 focus:border-pink-500 outline-none"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded-lg mb-4 focus:border-pink-500 outline-none"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded-lg mb-4 focus:border-pink-500 outline-none"
          onChange={handleChange}
        />

        <input
          type="number"
          name="monthlyAllowance"
          placeholder="Monthly Allowance (₹)"
          className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded-lg mb-6 focus:border-pink-500 outline-none"
          onChange={handleChange}
        />

        <button
          className="w-full bg-pink-600 hover:bg-pink-700 transition-all duration-300 p-3 rounded-lg font-semibold"
        >
          Register
        </button>

        <p className="text-center mt-4 text-zinc-400">
          Already have an account?{" "}
       <Link
         to="/"
         className="text-pink-500 hover:underline"
       >
          Login
       </Link>
    </p>
      </form>
    </div>
  );
};

export default Register;
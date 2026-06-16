import { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submitHandler = async (e) => {
  e.preventDefault();

  try {
    const data = await loginUser({
      email,
      password,
    });

    localStorage.setItem(
      "user",
      JSON.stringify(data)
    );

    navigate("/dashboard");

  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Login Failed"
    );
  }
};

  return (
    <div
      className="
      min-h-screen
      flex
      justify-center
      items-center
      bg-black
      text-white
      font-mono
    "
    >
      <form
        onSubmit={submitHandler}
        className="
        w-100
        bg-zinc-900
        border
        border-pink-500/30
        p-8
        rounded-2xl
        shadow-2xl
      "
      >
        <h1
          className="
          text-4xl
          font-bold
          text-center
          text-pink-500
          mb-2
        "
        >
          ExpenseTracker
        </h1>

        <p
          className="
          text-center
          text-zinc-400
          mb-8
        "
        >
          Smart Student Finance Manager
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          className="
            w-full
            bg-zinc-800
            border
            border-zinc-700
            text-white
            p-3
            rounded-lg
            mb-4
            outline-none
            focus:border-pink-500
          "
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="
            w-full
            bg-zinc-800
            border
            border-zinc-700
            text-white
            p-3
            rounded-lg
            mb-6
            outline-none
            focus:border-pink-500
          "
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="
            w-full
            bg-pink-600
            hover:bg-pink-700
            transition-all
            duration-300
            text-white
            font-semibold
            p-3
            rounded-lg
          "
        >
          Login
        </button>

      <p className="text-center mt-4 text-zinc-400">
  Don't have an account?{" "}
  <Link
    to="/register"
    className="text-pink-500 hover:underline"
  >
    Register
  </Link>
</p>

        <p
          className="
          text-center
          text-zinc-400
          mt-6
          text-sm
        "
        >
          Track smarter. Spend wiser.
        </p>
      </form>
    </div>
  );
};

export default Login;
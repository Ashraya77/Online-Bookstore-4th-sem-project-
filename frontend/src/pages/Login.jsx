import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAction } from "../Store/auth";
import { useDispatch } from "react-redux";
import library from "../assets/library.jpg";

function Login() {
  const [Values, setValues] = useState({
    username: "",
    password: "",
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const change = (e) => {
    const { name, value } = e.target;
    setValues({ ...Values, [name]: value });
  };

  const submit = async () => {
    try {
      if (Values.username === "" || Values.password === "") {
        alert("All fields are required");
      } else {
        const response = await axios.post(
          "http://localhost:1000/api/v1/sign-in",
          Values
        );

        dispatch(authAction.login());
        dispatch(authAction.changeRole(response.data.role));

        localStorage.setItem("id", response.data.id);
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);

        navigate("/profile");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen px-4 bg-gray-900 bg-center bg-cover"
      style={{ backgroundImage: `url(${library})` }}
    >
      <div className="w-full max-w-md p-8 border shadow-xl bg-white/40 backdrop-blur-md border-white/30 rounded-2xl">
        <h2 className="mb-6 text-3xl font-extrabold text-center text-gray-800">
          Welcome Back
        </h2>
        <p className="mb-6 text-sm text-center text-gray-600">
          Please login to your account
        </p>

        <div className="space-y-5">
          {/* Username */}
          <div>
            <label className="block mb-1 text-gray-700">Username</label>
            <div className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus-within:ring-2 focus-within:ring-teal-400">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M5.121 17.804A13.937 13.937 0 0112 15c2.486 0 4.799.76 6.879 2.056M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <input
                type="text"
                name="username"
                placeholder="Enter username"
                value={Values.username}
                onChange={change}
                required
                className="w-full ml-3 text-gray-800 bg-transparent outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-gray-700">Password</label>
            <div className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus-within:ring-2 focus-within:ring-teal-400">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 11c0-1.105.895-2 2-2s2 .895 2 2m-4 0c0 1.105-.895 2-2 2s-2-.895-2-2m6 2a6 6 0 01-6-6v0a6 6 0 0112 0v0a6 6 0 01-6 6z" />
              </svg>
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={Values.password}
                onChange={change}
                required
                className="w-full ml-3 text-gray-800 bg-transparent outline-none"
              />
            </div>
          </div>

          {/* Button */}
          <button
            onClick={submit}
            className="w-full py-3 font-semibold text-white transition duration-200 bg-teal-500 rounded-md hover:bg-teal-600"
          >
            Login
          </button>

          {/* Footer */}
          <p className="text-sm text-center text-gray-600">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/Signup")}
              className="font-medium text-teal-700 cursor-pointer hover:underline"
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

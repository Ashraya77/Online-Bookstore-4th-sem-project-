import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import library from "../assets/library.jpg"; 

function Signup() {
  const [Values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    address: "",
  });
  const navigate = useNavigate();
  
  const change = (e) => {
    const { name, value } = e.target;
    setValues({ ...Values, [name]: value });
  };

  const submit = async () => {
  try {
    const { username, email, password, address } = Values;

    if (!username || !email || !password || !address) {
      alert("All fields are required");
      return;
    }

    console.log("Submitting:", Values);

    const response = await axios.post("http://localhost:1000/api/v1/sign-up", Values);
    console.log("Signup success:", response.data);
    navigate("/Login");
    
  } catch (error) {
    if (error.response) {
      alert(error.response.data.message); 
      console.error("Backend error:", error.response.data);
    } else {
      alert("An unexpected error occurred.");
      console.error("Error:", error.message);
    }
  }
};

 return (
  <div className="flex items-center justify-center min-h-screen p-6 bg-gray-100"       style={{ backgroundImage: `url(${library})` }}
  >
    <div className="flex w-full max-w-4xl overflow-hidden bg-white rounded-lg shadow-lg backdrop-blur-md">
      {/* Left - Form Section */}
      <div className="w-full p-8 md:w-1/2">
        <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
        <p className="mt-2 text-gray-600">Sign up to get started</p>

        <div className="mt-6 space-y-4">
          {[
            {
              name: "username",
              type: "text",
              placeholder: "Enter your username",
              icon: (
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 15c2.485 0 4.798.76 6.879 2.055M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              ),
            },
            {
              name: "email",
              type: "email",
              placeholder: "Enter your email",
              icon: (
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12H8m8 0a4 4 0 00-8 0m8 0a4 4 0 01-8 0m8 0H8" />
                </svg>
              ),
            },
            {
              name: "password",
              type: "password",
              placeholder: "Enter your password",
              icon: (
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0-1.105.895-2 2-2s2 .895 2 2m-4 0c0 1.105-.895 2-2 2s-2-.895-2-2m6 2a6 6 0 01-6-6v0a6 6 0 0112 0v0a6 6 0 01-6 6z" />
                </svg>
              ),
            },
            {
              name: "address",
              type: "text",
              placeholder: "Enter your address",
              icon: (
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                </svg>
              ),
            },
          ].map(({ label, name, type, placeholder, icon }) => (
            <div key={name}>
              <label className="block mb-1 text-sm text-gray-700">{label}</label>
              <div className="flex items-center px-3 py-2 bg-white border rounded-md shadow-sm">
                {icon}
                <input
                  type={type}
                  name={name}
                  placeholder={placeholder}
                  value={Values[name]}
                  onChange={change}
                  className="w-full ml-2 text-gray-800 placeholder-gray-400 bg-transparent outline-none"
                  required
                />
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={submit}
          className="w-full py-3 mt-6 font-semibold text-white transition bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Sign Up
        </button>
      </div>

      {/* Right - Call to Action */}
      <div className="flex-col items-center justify-center hidden w-1/2 p-8 text-white bg-blue-600 md:flex">
        <h2 className="text-2xl font-bold">Welcome Back!</h2>
        <p className="mt-2 text-center">
          This is a signup page for account registration. Click below if you already have an account.
        </p>
        <button
          onClick={() => navigate("/Login")}
          className="px-6 py-2 mt-6 transition border border-white rounded-md hover:bg-white hover:text-blue-600"
        >
          Login Now
        </button>
      </div>
    </div>
  </div>
);

}

export default Signup; 
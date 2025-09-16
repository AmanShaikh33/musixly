
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserData } from "../context/UserContext";
import MM from "../assets/MM.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { LoginUser, loading } = UserData();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    // Hardcoded admin credentials
    const ADMIN_EMAIL = "admin@musixly.com";
    const ADMIN_PASSWORD = "admin123";

    try {
      if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        // Admin login successful
        navigate("/admin/dashboard");
      } else {
        // Normal user login via API
        await LoginUser(email, password, navigate);
      }
    } catch (err) {
      console.error("Login failed", err);
      alert("Invalid credentials");
    }
  };

  return (
    <>
      {loading ? (
        <h1 className="text-white text-center text-2xl mt-10">Loading...</h1>
      ) : (
        <div className="flex items-center justify-center min-h-screen bg-[#121212] px-4">
          <div className="flex flex-col lg:flex-row w-full max-w-4xl shadow-lg rounded-lg overflow-hidden">

            {/* Login Panel */}
            <div className="bg-white w-full lg:w-1/2 p-8 flex flex-col justify-center">
              <img src={MM} alt="Logo" className="w-20 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-center mb-2">Login</h1>

              <div className="flex justify-center gap-2 my-2">
                <span className="w-2 h-2 rounded-full border border-black"></span>
                <span className="w-2 h-2 rounded-full border border-black"></span>
                <span className="w-2 h-2 rounded-full border border-black"></span>
              </div>

              <p className="text-center text-sm text-gray-600 mb-6">or use your account</p>

              <form onSubmit={submitHandler} className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="border rounded px-4 py-2 text-sm bg-transparent focus:outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="border rounded px-4 py-2 text-sm bg-transparent focus:outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <p className="text-center text-sm text-gray-500">Forgot your password?</p>

                <button
                  type="submit"
                  className="bg-[#ff0000] text-white font-bold py-2 rounded-full mt-2 hover:bg-[#FF2E2E] transition-all"
                >
                  Login
                </button>
              </form>
            </div>

            {/* Right CTA Panel */}
            <div className="bg-[#ff0000] text-white w-full lg:w-1/2 p-8 flex flex-col justify-center items-center">
              <h2 className="text-3xl font-bold mb-4 text-center">Hello, Friend!</h2>
              <p className="text-center mb-6">
                Enter your personal details and start your journey with us
              </p>
              <Link
                to="/register"
                className="px-6 py-2 border border-white rounded-full font-bold hover:bg-white hover:text-[#ff0000] transition-all"
              >
                SIGN UP
              </Link>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Login;

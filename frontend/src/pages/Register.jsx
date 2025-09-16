import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserData } from "../context/UserContext";
import MM from "../assets/MM.png";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");

  const { registerUser, loading } = UserData();
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    const formdata = { name, email, password, dob, phone };
    registerUser(formdata, navigate);
  };

  return (
    <>
      {loading ? (
        <h1 className="text-white text-center text-2xl mt-10">Loading...</h1>
      ) : (
        <div className="flex flex-col lg:flex-row justify-center items-center bg-[#121212] min-h-screen w-full p-4">
          
          {/* Left Panel */}
          <div className="bg-[#ff0000] w-full max-w-md lg:h-[520px] flex flex-col justify-center items-center py-10 rounded-t-md lg:rounded-l-md lg:rounded-tr-none text-white">
            <p className="text-3xl font-bold mb-5 text-center">Welcome Back!</p>
            <p className="text-md text-center mx-6 mb-6">
              To keep connected with us please login with your personal info
            </p>
            <Link
              to="/login"
              className="text-md font-bold py-2 px-6 border border-white rounded-full hover:bg-white hover:text-[#ff0000] transition-all duration-300"
            >
              LOGIN IN
            </Link>
          </div>

          {/* Right Panel */}
          <div className="bg-white w-full max-w-md lg:h-[520px] flex flex-col items-center justify-center py-6 px-4 rounded-b-md lg:rounded-r-md lg:rounded-bl-none">
            <img src={MM} alt="Logo" className="w-20 mb-4" />
            <h1 className="text-2xl font-bold mb-4 text-center">Create Account</h1>

            <div className="flex gap-4 text-2xl mb-4">
              <i className="bx bxl-facebook border border-black rounded-full p-1 text-blue-600"></i>
              <i className="bx bxl-instagram-alt border border-black rounded-full p-1 bg-gradient-to-r from-purple-700 via-red-500 to-pink-500 bg-clip-text text-transparent"></i>
              <i className="bx bxl-linkedin border border-black rounded-full p-1 bg-gradient-to-r from-white via-blue-800 to-blue-500 bg-clip-text text-transparent"></i>
            </div>

            <p className="text-sm mb-4 text-center">or use your email for registration</p>

            <form onSubmit={submitHandler} className="w-full px-4">
              <div className="grid gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="border rounded-md px-3 py-2 text-sm focus:outline-none bg-gray-50"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="border rounded-md px-3 py-2 text-sm focus:outline-none bg-gray-50"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="border rounded-md px-3 py-2 text-sm focus:outline-none bg-gray-50"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <input
                  type="date"
                  placeholder="Date of Birth"
                  className="border rounded-md px-3 py-2 text-sm focus:outline-none bg-gray-50"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  className="border rounded-md px-3 py-2 text-sm focus:outline-none bg-gray-50"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <div className="flex justify-center mt-6">
                <button
                  type="submit"
                  className="bg-[#ff0000] text-white font-bold py-2 px-6 rounded-full hover:bg-[#FF2E2E] mb-[20px] transition-all duration-300"
                >
                  Sign up
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Register;

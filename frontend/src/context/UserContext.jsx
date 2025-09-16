import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

// Create context
const UserContext = createContext();

// Provider
export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true); // Start with loading = true

  // -------- REGISTER --------
  async function registerUser(formdata, navigate) {
    try {
      const { data } = await axios.post("http://localhost:8000/api/auth/register", formdata, {
        withCredentials: true,
      });
      setUser(data.user);
      setIsAuth(true);
      navigate("/");
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  }

  // -------- LOGIN --------
  async function LoginUser(email, password, navigate) {
    try {
      const { data } = await axios.post(
        "http://localhost:8000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );
      setUser(data.user);
      setIsAuth(true);
      navigate("/");
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  }

  // -------- FETCH USER --------
  async function fetchUser() {
    try {
      const { data } = await axios.get("http://localhost:8000/api/user/me", {
        withCredentials: true,
      });
      setUser(data);
      setIsAuth(true);
    } catch (error) {
      console.log("User not logged in");
      setIsAuth(false);
    } finally {
      setLoading(false);
    }
  }

  // -------- LOGOUT --------
  async function logoutUser(navigate) {
    try {
      const { data } = await axios.get("http://localhost:8000/api/auth/logout", {
        withCredentials: true,
      });
      toast.success(data.message);
      setUser(null);
      setIsAuth(false);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        isAuth,
        setIsAuth,
        registerUser,
        fetchUser,
        LoginUser,
        logoutUser,
        loading,
      }}
    >
      {children}
      <Toaster />
    </UserContext.Provider>
  );
};

// Hook to access context
export const UserData = () => useContext(UserContext);

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';

import { UserData } from './context/UserContext';
import { useAdmin } from './context/AdminContext';

import './App.css';

function App() {
  const { loading, isAuth } = UserData();
  const { admin, loading: adminLoading } = useAdmin();

  if (loading || adminLoading) {
    return <h1 className="text-white text-center mt-10">Loading...</h1>;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Default route based on user */}
        <Route
          path="/"
          element={
            isAuth ? (
              <Home />
            ) : admin ? (
              <Navigate to="/admin/dashboard" />
            ) : (
              <Login />
            )
          }
        />

        {/* User auth routes */}
        <Route path="/login" element={!isAuth && !admin ? <Login /> : <Navigate to="/" />} />
        <Route path="/register" element={!isAuth ? <Register /> : <Navigate to="/" />} />

        {/* Admin dashboard (protected) */}
        <Route
          path="/admin/dashboard"
          element={admin ? <AdminDashboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

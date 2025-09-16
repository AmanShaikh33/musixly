import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { UserContextProvider } from './context/UserContext.jsx'
import { AdminProvider } from "./context/AdminContext";


createRoot(document.getElementById('root')).render(
  <React.StrictMode>  
    <UserContextProvider>  
      <AdminProvider>
       <App />
       </AdminProvider>
    </UserContextProvider>
  </React.StrictMode>,
)

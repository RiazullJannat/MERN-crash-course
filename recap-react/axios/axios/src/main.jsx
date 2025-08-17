import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import { Outlet, RouterProvider } from 'react-router'
import router from './router/rotuer.jsx'
import MainLayout from './MainLayout.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)

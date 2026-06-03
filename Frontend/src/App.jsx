import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './component/Dashboard';

const router = createBrowserRouter([
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  }
]);

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App
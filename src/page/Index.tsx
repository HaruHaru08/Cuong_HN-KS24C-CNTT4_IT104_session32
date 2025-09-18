// import React from 'react'

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../components/EX7,8/Login";
import Register from "../components/EX7,8/Register";

export default function Index() {
  const routers = createBrowserRouter([
    {
      path: "/login",
      element: <Login></Login>,
    },
    {
      path: "/register",
      element: <Register></Register>,
    },
  ]);
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  );
}

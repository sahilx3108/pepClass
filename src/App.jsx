import { RouterProvider, createBrowserRouter } from "react-router"; 
import { Button } from "@/components/ui/button";
import React from 'react';

import RootLayout from "./layout/root-layout";
import AuthLayout from "./layout/auth-layout";

import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
import NotFound from "./pages/not-found";
import { Avatar } from "@radix-ui/react-avatar";
import { Calendar } from "lucide-react";

const routes = [
  {
    path: "/",
    element: <RootLayout />, 
    children: [
      { index: true, element: <Home /> },
      { path: "About", element: <div>About Page</div> },
      {
        path: "auth",
        element: <AuthLayout />,
        children: [
          { path: "login", element: <Login /> },
          { path: "register", element: <Register /> }
        ]
      },
      { path: "profile", element: <Profile /> },
      { path: "*", element: <NotFound /> }
    ]
  }
];

const router = createBrowserRouter(routes);

const App = () => {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
    
      
      {/* 2. This handles all your pages/routing */}
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
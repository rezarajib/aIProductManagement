import React from 'react'
import ReactDOM from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "./index.css";

// সঠিক পাথ এবং ফাইল ইম্পোর্ট
import MainLayout from './componets/Layout/MainLayout';
import Home from './componets/pages/Home';
import AIPrototype from './componets/pages/AIPrototype'; // সঠিক ফাইল
import QADashboard from './componets/pages/QADashboard';
import About from './componets/pages/About'; // সঠিক ফাইল
import Header from './componets/Header/Header';

// রাউটার কনফিগারেশন
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, 
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "ai-prototype",
        element: <AIPrototype />,
      },
      {
        path: "qa-dashboard",
        element: <QADashboard />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "header",
        element:<Header/>,
      }
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
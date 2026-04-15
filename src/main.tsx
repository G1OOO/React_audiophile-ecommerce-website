import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import Home from "./pages/home";
import Headphones from "./pages/headphones";
import Speakers from "./pages/speakers";
import Earphones from "./pages/earphones";
import Checkout from "./pages/checkout"
import ProductDetail from "./pages/ProductDetail";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "headphones",
        element: <Headphones />,
      },
      {
        path: "speakers",
        element: <Speakers />,
      },
      {
        path: "earphones",
        element: <Earphones />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "product/:slug",
        element: <ProductDetail />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);

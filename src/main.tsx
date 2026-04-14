import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/home";
import Headphones from "./pages/headphones";
import Earphones from "./pages/earphones";
import Speakers from "./pages/speakers";
import Checkout from "./pages/checkout";
import Product1 from "./pages/product1";
import Product2 from "./pages/product2";
import Product3 from "./pages/product3";
import Product4 from "./pages/product4";
import Product5 from "./pages/product5";
import Product6 from "./pages/product6";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/Home",
    element: <Home />,
  },
  {
    path: "/Headphones",
    element: <Headphones />,
  },
  {
    path: "/EarPhones",
    element: <Earphones />,
  },
  {
    path: "/Speakers",
    element: <Speakers />,
  },
  {
    path: "/Checkout",
    element: <Checkout />,
  },
  {
    path: "/product-xx99-mark-two-headphones",
    element: <Product1 />,
  },
  {
    path: "/product-zx9-speaker",
    element: <Product2 />,
  },
  {
    path: "/product-zx7-speaker",
    element: <Product3 />,
  },
  {
    path: "/product-earphones",
    element: <Product4 />,
  },
  {
    path: "/product-xx59-headphones",
    element: <Product5 />,
  },
  {
    path: "/product-xx99-mark-one-headphones",
    element: <Product6 />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);

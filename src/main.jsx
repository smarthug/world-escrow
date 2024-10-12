import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import ErrorPage from "./pages/error-page.jsx";
import Escrow from "./pages/escrow-offers";
import History from "./pages/history";
// import Shop from "./pages/shop/index.jsx";
import Inventory from "./pages/inventory/index.jsx";
import EscrowById from "./pages/escrow-id/index.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Navigate to="/escrow" replace />
      },
      {
        path: "escrow",
        element: <Escrow />,
        children: [
          {


          }
        ]
      },
      {
        path: "history",
        element: <History />,
      },
      {
        path: "inventory",
        element: <Inventory />,
      },
      {
        path: "escrow/:id",
        element: <EscrowById />,

        loader: ({ params }) => {
          console.log(params.id); // "hotspur"
          return params.id;
        }
      }

    ]
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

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
import EscrowError from "./pages/escrow-id/escrowError.jsx";
import EscrowCreate from "./pages/escrow-create/index.jsx";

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
        path: "escrow/create",
        element: <EscrowCreate />,
      },
      {
        path: "escrow/:escrowCount/:sellerAddress/:buyerAddress/:escrowUUID",
        element: <EscrowById />,
        errorElement: <EscrowError />,

        loader: ({ params }) => {
          // console.log(params.id); // "hotspur"
          // return params.id;
          const { escrowCount, sellerAddress, buyerAddress, escrowUUID } = params;
          return {
            escrowCount,
            sellerAddress,
            buyerAddress,
            escrowUUID
          };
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





// function parseUrlToObject(url) {
//   // '-'를 기준으로 분해
//   const parts = url.split('-');

//   // parts 배열의 각 항목을 객체에 할당
//   if (parts.length === 4) {
//     return {
//       transactionNumber: parts[0],
//       sellerAddress: parts[1],
//       buyerAddress: parts[2],
//       transactionUUID: parts[3],
//     };
//   } else {
//     throw new Error("URL 형식이 올바르지 않습니다.");
//   }
// }
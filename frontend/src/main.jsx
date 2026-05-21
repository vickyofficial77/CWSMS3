import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,

          style: {
            background: "#0f172a",
            color: "#fff",
            borderRadius: "18px",
            padding: "14px 18px",
            fontWeight: "700",
            fontSize: "14px",
          },

          success: {
            iconTheme: {
              primary: "#14b8a6",
              secondary: "#fff",
            },
          },

          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />

      <App />
    </BrowserRouter>
  </React.StrictMode>
);
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Diem vao ung dung React (CSR)
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
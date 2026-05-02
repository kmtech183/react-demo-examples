import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ border: "2px solid red", padding: "10px" }}>
      <h2>Example React Props:</h2>
      <App />
    </div>
  </StrictMode>,
);

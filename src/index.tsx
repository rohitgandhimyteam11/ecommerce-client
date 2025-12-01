import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import StoresProvider from "./context/StoresProvider";
import "./index.css";


createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <StoresProvider>
      <App />
    </StoresProvider>
  </BrowserRouter>
);
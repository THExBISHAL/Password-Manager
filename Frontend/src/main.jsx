import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Manager from "./Component/Manager";
import Password from "./Component/Passwords.jsx";
import { Toaster } from "@/components/ui/sonner";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Manager />} />
          <Route path="/password" element={<Password />} />
        </Route>
      </Routes>
    </BrowserRouter>
    <Toaster />
  </StrictMode>
);

import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "@fontsource/stix-two-text/400.css";
import "@fontsource/stix-two-text/700.css";
import "@fontsource/stix-two-text/400-italic.css";
import "./styles/theme.css";
import "./styles/layout.css";

createRoot(document.getElementById("root")).render(<App />);

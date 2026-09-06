import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./release.css";

const root = document.getElementById("root");
hydrateRoot(root, <App route={window.location.pathname} />);

import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import { GuestsProvider } from "./context/GuestsContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <HashRouter>
      <GuestsProvider>
        <App />
      </GuestsProvider>
    </HashRouter>
  </React.StrictMode>
);

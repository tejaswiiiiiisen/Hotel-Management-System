import React, { Component } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { getCurrentOrg, getCurrentOrgId, getCurrentOrgStatus } from "./auth.js";

if (typeof window !== "undefined") {
  window.getCurrentOrg = getCurrentOrg;
  window.getCurrentOrgId = getCurrentOrgId;
  window.getCurrentOrgStatus = getCurrentOrgStatus;
}

class RootErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Root ErrorBoundary caught an unhandled error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0f172a",
            color: "#f8fafc",
            fontFamily: "system-ui, -apple-system, sans-serif",
            padding: "24px",
          }}
        >
          <div
            style={{
              maxWidth: "480px",
              width: "100%",
              background: "#1e293b",
              padding: "36px",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
              border: "1px solid #334155",
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🏨</div>
            <h2 style={{ fontSize: "20px", fontWeight: "800", margin: "0 0 10px", color: "#ffffff" }}>
              Application Recovered Gracefully
            </h2>
            <p style={{ fontSize: "14px", color: "#94a3b8", margin: "0 0 24px", lineHeight: "1.6" }}>
              An unexpected render issue occurred. Your data is safe. Click below to refresh the workspace.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={{
                  padding: "10px 24px",
                  borderRadius: "10px",
                  border: "none",
                  background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                  color: "#ffffff",
                  fontWeight: "700",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                Refresh App
              </button>
              <button
                type="button"
                onClick={() => {
                  window.location.href = "/";
                }}
                style={{
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: "1px solid #475569",
                  background: "transparent",
                  color: "#cbd5e1",
                  fontWeight: "700",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                Go to Home
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RootErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </RootErrorBoundary>
  </React.StrictMode>
);

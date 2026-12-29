import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth/AuthContext";
import { buildId } from "./pendo-build";
import "./styles.css";

// Starts Novus by Pendo once, before the app renders, with an anonymous visitor. The agent restores a
// returning visitor from its own storage, and AuthProvider identifies the signed-in user.
pendo.initialize({
  buildId,
  visitor: {
    id: "",
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);

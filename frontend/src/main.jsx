import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "leaflet/dist/leaflet.css";
import App from "./App.jsx";
import { hydrateState } from "./components/state";

async function start() {
  try {
    await hydrateState();
  } catch (error) {
    console.error("Failed to hydrate application state", error);
  }

  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

start();

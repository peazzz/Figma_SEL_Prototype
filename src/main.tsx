import { MeetingProvider } from "./components/FamilyMeeting";
import { FamilyProvider } from "./FamilyProfile";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { installScrollbars } from "./scrollbars";

const removeScrollbars = installScrollbars();
if (import.meta.hot) import.meta.hot.dispose(removeScrollbars);

// Each page load starts a fresh, signed-in demonstration account.
try {
  localStorage.removeItem("sel-account-email-bindings");
  localStorage.removeItem("sel-view-permissions");
  localStorage.removeItem("sel-demo-first-week");
  localStorage.removeItem("sel-map-hide-ethics-notice");
  for (const key of Object.keys(localStorage)) {
    if (key.startsWith("sel-family-reflections-v1:") || key.startsWith("sel-practice:")) localStorage.removeItem(key);
  }
} catch {
  // The prototype also runs when local storage is unavailable.
}
try {
  sessionStorage.removeItem("sel-account-session");
  for (const key of Object.keys(sessionStorage)) {
    if (key.startsWith("academy-repair-note-")) sessionStorage.removeItem(key);
  }
} catch {
  // The prototype also runs when browser storage is unavailable.
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <FamilyProvider><MeetingProvider><App /></MeetingProvider></FamilyProvider>
  </React.StrictMode>,
);

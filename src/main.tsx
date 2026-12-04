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
  sessionStorage.removeItem("sel-account-session");
} catch {
  // The prototype also runs when browser storage is unavailable.
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <FamilyProvider><MeetingProvider><App /></MeetingProvider></FamilyProvider>
  </React.StrictMode>,
);

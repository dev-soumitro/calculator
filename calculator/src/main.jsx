import { createRoot } from "react-dom/client";
import App from "./App";
import "./globals.css";

// get root element
const rootElement = document.querySelector("#root");

// create root
const root = createRoot(rootElement);

//render app
root.render(
  <>
    <App />
  </>
);

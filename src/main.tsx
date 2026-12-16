import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

document.body.classList.add("grain");
createRoot(document.getElementById("root")!).render(<App />);

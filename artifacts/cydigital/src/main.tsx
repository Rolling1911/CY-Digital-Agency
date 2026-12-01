import { createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/manrope";
import "@fontsource/noto-serif/600.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

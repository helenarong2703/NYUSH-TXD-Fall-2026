import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Edition from "./Edition";
import projects from "./fall.json";

createRoot(document.getElementById("root")).render(
  <StrictMode><Edition projects={projects}/></StrictMode>
);

import cards from "virtual:gatehouse-cards";
import { createRoot, hydrateRoot } from "react-dom/client";
import { page } from "./page";
import "./styles/index.css";

const root = document.getElementById("root");
if (!root) throw new Error("index.html has no #root");

if (import.meta.env.DEV) createRoot(root).render(page(cards));
else hydrateRoot(root, page(cards));

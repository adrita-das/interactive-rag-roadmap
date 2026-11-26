import "./style.css";
import { applyLang, toggleLang } from "./i18n.js";
import { initLearn } from "./learn.js";

initLearn();
document.getElementById("lang-btn").addEventListener("click", toggleLang);
applyLang();
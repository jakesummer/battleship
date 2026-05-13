import "./styles/style.css";
import displayManager from "./modules/displayManager.js";

document.getElementById("end-dialog").showModal();
displayManager.init();
displayManager.renderHumanBoard();
displayManager.renderEnemyBoard();

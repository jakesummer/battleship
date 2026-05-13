import "./styles/base/global.css";
import "./styles/base/reset.css";
import "./styles/components/board.css";
import "./styles/components/dialog.css";
import "./styles/components/game-status.css";
import "./styles/screens/game-play.css";
import "./styles/screens/placement.css";

import displayManager from "./modules/displayManager.js";
import placementManager from "./modules/placementManager.js";

placementManager.init();
displayManager.init();
displayManager.renderHumanBoard();
displayManager.renderEnemyBoard();

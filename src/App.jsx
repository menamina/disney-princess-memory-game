import { useState } from "react";
import "./App.css";

import RenderTop from "./components/renderTop";

function App() {
  const [ready, setReady] = useState(false);

  if (!ready) {
    return (
      <div class="introParent">
        <RenderTop playGame={setReady} />
      </div>
    );
  }

  // else return the game
}

export default App;

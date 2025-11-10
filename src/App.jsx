import { useState } from "react";
import "./App.css";

import RenderTop from "./components/renderTop";

function App() {
  const [ready, setReady] = useState(false);

  if (ready) {
    return <RenderTop />;
  }

  // else return the game
}

export default App;

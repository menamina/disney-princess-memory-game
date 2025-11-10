import { useState, useEffect } from "react";
import "./App.css";

import PreGame from "./components/pregame";
import ScoreBoard from "./components/scoreboard";
import RenderGame from "./components/renderGame";

function App() {
  const [ready, setReady] = useState(false);
  const [princesses, setPrincesses] = useState([]);
  const [counter, setCounter] = useState({ regularCount: 0, bestCount: 0 });
  const [alreadyClicked, setClicked] = useState([]);

  const princessNames = [
    "Ariel",
    "Belle",
    "Cinderella",
    "Tiana",
    "Aurora",
    "Mulan",
    "Jasmine",
    "Snow White",
    "Pocahontas",
    "Rapunzel",
    "Moana",
    "Merida",
    "Elsa",
    "Elena",
    "Raya",
  ];

  useEffect(() => {
    async function getPrincesses() {
      try {
        const response = await fetch("https://api.disneyapi.dev/character");
        const data = await response.json();

        const filteredList = data.data.filter((item) =>
          princessNames.includes(item.name)
        );
        setPrincesses(filteredList);
      } catch (err) {
        alert(err);
      }
    }
    getPrincesses();
  }, []);
  // ^ that box means to run this once only when this component mounts

  if (!ready) {
    return (
      <div className="introParent">
        <PreGame playGame={setReady} />
      </div>
    );
  }

  return (
    <div className="gameParent">
      <ScoreBoard counterData={counter} />
      <RenderGame
        princessData={princesses}
        counter={counter}
        counterUpdater={setCounter}
      />
    </div>
  );

  // else return the game
}

export default App;

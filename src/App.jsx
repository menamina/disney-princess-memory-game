import { useState, useEffect } from "react";
import "./App.css";

import PreGame from "./components/pregame";
import ScoreBoard from "./components/scoreboard";
import RenderGame from "./components/renderGame";

function App() {
  const [ready, setReady] = useState(false);
  const [ponies, setPonies] = useState([]);
  const [counter, setCounter] = useState({ regularCounter: 0, bestCounter: 0 });
  const [alreadyClicked, setClicked] = useState([]);

  const ponyNames = [
    "Applejack",
    "Rainbow Dash",
    "Fluttershy",
    "Rarity",
    "Twilight Sparkle",
    "Pinkie Pie",
    "Princess Celestia",
    "Princess Luna",
    "Princess Cadance",
    "Flurry Heart",
    "Aunt Orange",
    "Sweetie Belle",
    "Big McIntosh",
    "Uncle Orange",
    "Spike",
  ];

  useEffect(() => {
    async function getponies() {
      try {
        const response = await fetch("https://ponyapi.net/v1/character/all");
        const data = await response.json();

        const filteredList = data.data.filter((item) =>
          ponyNames.includes(item.name)
        );
        setPonies(filteredList);
      } catch (err) {
        alert(err);
      }
    }
    getponies();
  }, []);
  // ^ that box means to run this once only when this component mounts

  function randomize(list) {
    const copyOfList = [...list];
    for (let x = 0; x < copyOfList.length - 1; x++) {
      const randomIndex = Math.floor(Math.random() * (copyOfList.length - 1));
      const tempVal = copyOfList[x];
      copyOfList[x] = copyOfList[randomIndex];
      copyOfList[randomIndex] = tempVal;
    }
    return copyOfList;
  }

  function handleClick(ponyName) {
    if (!alreadyClicked.includes(ponyName)) {
      setClicked((prev) => [...prev, ponyName]);
      setCounter((prev) => ({
        ...prev,
        regularCounter: prev.regularCounter + 1,
      }));
    } else {
      setCounter((prev) => ({
        regularCounter: 0,
        bestCounter:
          prev.regularCounter > prev.bestCounter
            ? prev.regularCounter
            : prev.bestCounter,
      }));

      setClicked([]);
    }

    setPonies((previousList) => randomize(previousList));
  }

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
      <RenderGame ponyData={ponies} divClick={handleClick} />
    </div>
  );
}

export default App;

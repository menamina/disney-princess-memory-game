import { useState, useEffect } from "react";
import "./App.css";

import PreGame from "./components/pregame";
import ScoreBoard from "./components/scoreboard";
import RenderGame from "./components/renderGame";

function App() {
  const [ready, setReady] = useState(false);
  const [princesses, setPrincesses] = useState([]);
  const [counter, setCounter] = useState({ regularCounter: 0, bestCounter: 0 });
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

        console.log(data.data.map((item) => item.name));

        const filteredList = data.data.filter((item) =>
          princessNames.includes(item.name)
        );
        setPrincesses((prev) => [...prev, filteredList]);
      } catch (err) {
        alert(err);
      }
    }
    getPrincesses();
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

  function handleClick(princessName) {
    if (!alreadyClicked.includes(princessName)) {
      setClicked((prev) => [...prev, princessName]);
      setCounter((prev) => ({
        ...prev,
        regularCounter: prev.regularCounter + 1,
      }));
    } else {
      setCounter((prev) => ({
        regularCounter: 0,
        bestCount:
          prev.regularCounter > prev.bestCounter
            ? prev.regularCounter
            : prev.bestCounter,
      }));
    }

    setPrincesses((previousList) => randomize(previousList));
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
      <RenderGame princessData={princesses} divClick={handleClick} />
    </div>
  );
}

export default App;

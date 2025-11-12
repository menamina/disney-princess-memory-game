import MLP from "./mainmlp.png";

export default function PreGame({ playGame }) {
  return (
    <div className="introContainer">
      <img src={MLP} className="mainMLP" alt="My little pony logo"></img>
      <div className="blurb">
        <h1>Memory..</h1>
        <h2>My Little Pony Edition!</h2>
        <h3>For each image you click your score will increase</h3>
        <h3>However, click the same image twice and your score resets</h3>
        <h3>see if you can beat your high score</h3>
      </div>

      <button onClick={() => playGame(true)} className="btn">
        Begin!
      </button>
    </div>
  );
}

// when the button is clicked render the game - pass in state to keep track;

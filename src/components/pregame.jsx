export default function PreGame({ playGame }) {
  return (
    <div>
      <div className="blurb">
        <h1>Memory..</h1>
        <h2>Disney Princess Edition</h2>
        <h3>For each image you click your score will increase</h3>
        <h3>However, click the same image twice and your score resets</h3>
        <h3>see if you can beat your high score</h3>
      </div>

      <h3>Ready?!</h3>
      <button onClick={() => playGame(true)}>Click me</button>
    </div>
  );
}

// when the button is clicked render the game - pass in state to keep track;

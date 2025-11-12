// pass in score + updatter for score
// if a div is clicked .. get the name / id / key
// make an array - empty
// if id is not there push it increment score
// if it is reset the count

// at the moment of reset
// if it is clicked more than once.. take the score
// compare it to the best score - if higher than best score that becomes best score
// ^ create a function there

import Logo from "./mlpsmalllogo.png";

export default function ScoreBoard({ counterData }) {
  return (
    <div class="scoreDiv">
      <img
        src={Logo}
        className="scoreLogo"
        alt="my little pony rainbow logo"
      ></img>
      <div class="score">
        <p>Score: {counterData.regularCounter}</p>
        <p>Best Score: {counterData.bestCounter}</p>
      </div>
    </div>
  );
}

// pass in score + updatter for score
// if a div is clicked .. get the name / id / key
// make an array - empty
// if id is not there push it increment score
// if it is reset the count

// at the moment of reset
// if it is clicked more than once.. take the score
// compare it to the best score - if higher than best score that becomes best score
// ^ create a function there

export default function ScoreBoard({princessName, counterData, updateData}){
        let alreadyClicked = [];
        if (!princessName in alreadyClicked){
            alreadyClicked.push(princessName);
            counterUpdater((prev) => {...prev, regularCount: prev.regularCount + 1});
        } else {
            let bestCount = counter.regularCount;
            
        }

    }
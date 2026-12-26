import {useState} from "react";

function Scoreboard({score, bestScore}){
    return(
      <div> 
        <h2>Score: {score}</h2>
        <h2>Best Score: {bestScore}</h2>
      </div>
    )
}




export default function App(){
    const [score, setScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);


  return(
    <>
        <h1>Memory Card Game</h1>
        <Scoreboard score={score}/>
        <button onClick={()=> (setScore(score + 1))}>Add</button>
    </>
  )
}
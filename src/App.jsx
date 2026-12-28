import {useState, useEffect} from "react";
import "./App.css"

function Scoreboard({score, bestScore}){
    return(
      <div className="scoreboard">
        <div className="score-box">
          <span>Current Score</span>
          <h2>{score}</h2>
        </div>
        <div className="score-box">
          <span>Best Score</span>
          <h2>{bestScore}</h2>
        </div>
      </div>
    )
}


function ErrorMsg({pokemon}){
  return(
    <div className="error-message">
      <h3>You already selected {pokemon.name}! </h3>
    </div>
  )
}

function WinMsg() {
    return (
        <div className="win-message">
            <h2>You Caught Them All!</h2>
            <p>Incredible memory! You've successfully selected every Pokémon without repeating one.</p>
            <p>You're a true Pokémon Master!</p>
        </div>
    );
}
function Card({pokemon, click, gameOver}){
    return(
        <button
            className="pokemon-card"
            onClick={() => click(pokemon)}
            disabled={gameOver}
        >
            <img src={pokemon.image} alt={pokemon.name}/>
            <h2>{pokemon.name}</h2>
        </button>
    )
}
function Grid({pokemons, CardClick, gameOver}){
    return(
        <div className="pokemon-grid">
            {pokemons.map((pokemon)=> (
                <Card
                    key={pokemon.id}
                    pokemon={pokemon}
                    click={CardClick}
                    gameOver={gameOver}
                />
            ))}
        </div>
    )
}



export default function App(){
    const [score, setScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    const [pokemons, setPokemons] = useState([]);
    const [clicked, setClicked] = useState([]);
    const [error, setError] = useState(null);
    const [hasWon, setHasWon] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    


//shuffle algorithm
function shuffleCards() {
    setPokemons(prev =>
        [...prev].sort(() => Math.random() - 0.5)
    );
}

function restartGame() {
    setClicked([]);
    setScore(0);
    setGameOver(false);
    setError(null);
    shuffleCards();
    setHasWon(false);
}

function CardClick(pokemon){

  if (clicked.length + 1 === pokemons.length) {
    setBestScore(score + 1);
    setHasWon(true);
   setGameOver(true);
}


    if(!clicked.includes(pokemon.id)){
      setClicked([...clicked ,pokemon.id]);
      console.log("added");
      setScore(score + 1);
      setError(null);


    }else{
      console.log("already selected");
      if(score > bestScore){
          setBestScore(score);
      }
      setGameOver(true);
      setScore(0);
      setClicked([]);
      setError(pokemon);
    }

    shuffleCards()
}



      
useEffect(()=>  {
      async function getPokemon(){
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=15")

  const data = await response.json();

  const pokemonDetails = await Promise.all(
    data.results.map(async (pokemon)=> {
      const response = await fetch(pokemon.url);
      return response.json();
    })
  )

  const cards = pokemonDetails.map((pokemon)=>({
    id: pokemon.id,
    name: pokemon.name,
    image: pokemon.sprites.front_default
  }))

  setPokemons([...cards].sort(() => Math.random() - 0.5));
}

    getPokemon();
}, [])




  return(
    <>
        <h1 className="game-title">
    <svg
        className="pokeball-icon"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="50" cy="50" r="46" fill="white" stroke="#263445" strokeWidth="5"/>

        <path d="M5 50 A45 45 0 0 1 95 50 H5Z" fill="#e63946"/>

        <path d="M5 50 H95" stroke="#263445" strokeWidth="7"/>

        <circle cx="50" cy="50" r="13" fill="white" stroke="#263445" strokeWidth="5"/>
        <circle cx="50" cy="50" r="6" fill="#e63946"/>
    </svg>

    gotta catch'em all
</h1>
        <div className="instructions">
    <h2>How to Play</h2>
    <p>
        Click on a Pokémon card to earn a point. 
        Each Pokémon can only be selected once!
    </p>
    <p>
        The cards will shuffle after every selection, 
        so remember which Pokémon you've already clicked.
    </p>
    <p>
        Select the same Pokémon twice and your score resets. 
        Try to beat your best score!
    </p>
</div>
        <Scoreboard score={score} bestScore={bestScore}/>

            {error && <ErrorMsg pokemon={error} />}

            <div className="container">
                <Grid gameOver={gameOver} pokemons={pokemons} CardClick={CardClick}/>
            </div>

            {hasWon && <WinMsg />}

            {gameOver && (
    

    <button className="play-again" onClick={restartGame}>
    Play Again
</button>
)}

           
    </>
  )
}
import {useState, useEffect} from "react";
//import {Cardgrid} from "./cardGrid.jsx";

function Scoreboard({score, bestScore}){
    return(
      <div> 
        <h2>Score: {score}</h2>
        <h2>Best Score: {bestScore}</h2>
      </div>
    )
}

function Card({pokemon}){
    return(
        <>
            <div> 
                <h2>{pokemon.name}</h2>
                <img src={pokemon.image} alt="image"></img>
            </div>
        </>
    )
}

function Grid({pokemons}){
  
   
  return(
    <div>
      {pokemons.map((pokemon)=> (
        <Card key={pokemon.id} pokemon={pokemon}/>
      ))}
    </div>
  )
}



export default function App(){
    const [score, setScore] = useState(0);
    //const [bestScore, setBestScore] = useState(0);
    const [pokemons, setPokemons] = useState([]);

      
useEffect(()=>  {
      async function getPokemon(){
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=12")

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

   setPokemons(cards);
}

    getPokemon();
}, [])





  return(
    <>
        <h1>Memory Card Game</h1>
        <Scoreboard score={score}/>
        <button onClick={()=> (setScore(score + 1))}>Add</button>

            <div className="container">
                <Grid pokemons={pokemons}/>
            </div>
    </>
  )
}
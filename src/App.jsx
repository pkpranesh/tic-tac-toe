import React, { useState, useEffect } from "react";
import ScoreBoard from './components/ScoreBoard'
import GameBoard from './components/GameBoard'
import {getAIMoverFromOpenRouter} from './utils/aiopenRouter'
import { checkWinner } from "./utils/Winner";

function App() {

// State for the 3x3 board 9 cells

const [board ,setBoard]= useState(Array(9).fill(null))

//

// is ot player turn 
const [isPlayerTurn, setIsPlayerTurn] = useState(true);

//Who wins("X","O" or "Draw")
const [winner, setWinner] = useState(null);

// Score tracking
const [score, setScore] = useState({
  X: 0,
  O: 0
});

// player clicks square
const handleClick =(i)=>{
  if (!isPlayerTurn ||board[i] || winner){return}
  const newBoard =[...board];
  newBoard[i]="X";
  setBoard(newBoard);
  console.log(newBoard);
  setIsPlayerTurn(false);

}

useEffect(()=>{
  if(!isPlayerTurn && !winner){
    const aiTurn = async ()=>{
      const move =  await getAIMoverFromOpenRouter(board);
      if(move !== null && board[move] === null){
        
        const newBoard =[...board];
        newBoard[move]="O";
        setBoard(newBoard);
        setIsPlayerTurn(true);

        
      }

    }
    const timeout = setTimeout(aiTurn,600);
    return ()=> clearTimeout(timeout);
    

  }
},[board,winner,isPlayerTurn])

useEffect(()=>{
  const result = checkWinner(board);
  if(result?.winner){
    setWinner(result.winner);
    setScore(prev=>({
      ...prev,
      [result.winner]:prev[result.winner]+1
    }))
  }
},[board])

const restartGame =()=>{
  setBoard(Array(9).fill(null));
  setWinner(null);
  setIsPlayerTurn(true);
}


  return (  
    <div className='min-h-screen bg-[#0f172A] text-white flex flex-col justify-center items-center'>
      <h1 className='text-3xl font-bold mb-4'>Tick Tac T-AI</h1>
      <ScoreBoard score={score} />
      <GameBoard board={board} handleClick={handleClick} />

      {winner && (
        <div className="">
        {  winner === "Draw" ? "Draw" : `${winner} Wins`}
        <button onCLick={restartGame}>
          Play Again
        </button>
        </div>
      )} 
    </div>
  )
}

export default App

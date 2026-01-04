"use client";
import { cn } from "@/app/lib/utils";
import { Button } from "@radix-ui/themes";
import { useState } from "react";

// To do
//  actually disable click when the square has been selected
// log game moves
// game over=> show game over screen on win or draw
// would split this component out but practising a live coding format

// types
export type PlayerToken = "X" | "O" | null;

// repeatable styles
const rowClass = "flex flex-row gap-1 items-center justify-center";
const squareClass =
  "flex flex-col items-center justify-center p-2 aspect-square max-w-[64px] w-[64px] bg-white/20 rounded-sm text-black font-bold text-xl border border-transparent hover:border-white hover:cursor-pointer";

// logic
function calculateWinner(squares: PlayerToken[]) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[b] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

// components
function Square({
  className,
  value,
  onSquareClick,
}: {
  className: string;
  value: PlayerToken;
  onSquareClick: () => void;
}) {
  return (
    <button
      className={cn(className, !!value && "bg-white")}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function Board() {
  const initialBoard = Array(9).fill(null);
  const [squares, setSquares] = useState<PlayerToken[]>(initialBoard);
  // X starts
  const [currentPlayer, setCurrentPlayer] = useState<PlayerToken>("X");

  // get next player or winner and show message

  const winner = calculateWinner(squares);
  const draw = !winner && squares.filter((item) => !item).length === 0;

  let status;
  if (winner) {
    status = "Winner is " + `${winner}!`;
  } else if (draw) {
    status = "It's a draw! Play Again?";
  } else {
    status = "Next Player is " + currentPlayer;
  }

  // onSquareClick- passed to squares
  function handleSquareClick(i: number) {
    // if square is selected or there is a winner
    if (!!squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = [...squares];
    if (currentPlayer === "X") {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    setSquares(nextSquares);
    setCurrentPlayer(currentPlayer == "X" ? "O" : "X");
  }

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <p>{status}</p>
      <div
        id="width-container"
        className="flex flex-col items-start justify-start"
      >
        <div className="flex flex-col items-start justify-start gap-1 border border-white p-2 rounded-md">
          <div className={rowClass}>
            <Square
              className={squareClass}
              value={squares[0]}
              onSquareClick={() => handleSquareClick(0)}
            />
            <Square
              className={squareClass}
              value={squares[1]}
              onSquareClick={() => handleSquareClick(1)}
            />
            <Square
              className={squareClass}
              value={squares[2]}
              onSquareClick={() => handleSquareClick(2)}
            />
          </div>
          <div className={rowClass}>
            <Square
              className={squareClass}
              value={squares[3]}
              onSquareClick={() => handleSquareClick(3)}
            />
            <Square
              className={squareClass}
              value={squares[4]}
              onSquareClick={() => handleSquareClick(4)}
            />
            <Square
              className={squareClass}
              value={squares[5]}
              onSquareClick={() => handleSquareClick(5)}
            />
          </div>
          <div className={rowClass}>
            <Square
              className={squareClass}
              value={squares[6]}
              onSquareClick={() => handleSquareClick(6)}
            />
            <Square
              className={squareClass}
              value={squares[7]}
              onSquareClick={() => handleSquareClick(7)}
            />
            <Square
              className={squareClass}
              value={squares[8]}
              onSquareClick={() => handleSquareClick(8)}
            />
          </div>
        </div>
      </div>
      <Button onClick={() => setSquares(initialBoard)}>Reset Game</Button>
    </div>
  );
}

function GameLog() {
  // show selected square status=> number selected and token placed
  // map=> use i + 1 in map for turn number to count from 1
  return (
    <div className="flex flex-col">
      <h2>Game Log</h2>
      <ol>number selected, token placed, and turn number</ol>
    </div>
  );
}

// main component
const TicTacToe = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <h2 className="font-bold text-xl">Tic Tac Toe</h2>
      <Board />
      <GameLog />
    </div>
  );
};

export default TicTacToe;

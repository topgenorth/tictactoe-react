import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
import { getProjectEnvVariables } from "./shared/projectEnvVariables";

const projectEnvVariables = getProjectEnvVariables();

function Square({ value, onSquareClicked }) {
  return (
    <button className="square" onClick={onSquareClicked}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  const winner = calculateWinner(squares);
  let status;

  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next Player: " + (xIsNext ? "X" : "O");
  }

  function handleSquareClicked(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }

    onPlay(nextSquares);
  }

  return (
    <>
      <div className="board-row">{status}</div>
      <div className="board-row">
        <Square
          value={squares[0]}
          onSquareClicked={() => handleSquareClicked(0)}
        />
        <Square
          value={squares[1]}
          onSquareClicked={() => handleSquareClicked(1)}
        />
        <Square
          value={squares[2]}
          onSquareClicked={() => handleSquareClicked(2)}
        />
      </div>
      <div className="board-row">
        <Square
          value={squares[3]}
          onSquareClicked={() => handleSquareClicked(3)}
        />
        <Square
          value={squares[4]}
          onSquareClicked={() => handleSquareClicked(4)}
        />
        <Square
          value={squares[5]}
          onSquareClicked={() => handleSquareClicked(5)}
        />
      </div>
      <div className="board-row">
        <Square
          value={squares[6]}
          onSquareClicked={() => handleSquareClicked(6)}
        />
        <Square
          value={squares[7]}
          onSquareClicked={() => handleSquareClicked(7)}
        />
        <Square
          value={squares[8]}
          onSquareClicked={() => handleSquareClicked(8)}
        />
      </div>
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove];
  const xIsNext = currentMove % 2 == 0;

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);

  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <>
    <div>{`Welcome to ${projectEnvVariables.envVariables.VITE_APPLICATION_NAME} v${projectEnvVariables.envVariables.VITE_APPLICATION_VERSION}`}</div>
    <div></div>
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} onPlay={handlePlay} squares={currentSquares} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
    </>
  );
}

function calculateWinner(squares) {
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
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

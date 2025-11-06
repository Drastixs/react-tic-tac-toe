import { useState } from "react";
import "../css/Game.css";
import { Board, X_PIECE, O_PIECE, EMPTY } from "./Board.jsx";
import Replay_Menu from "./Replay-Menu.jsx";
import {
    WIN_TOP_ROW,
    WIN_MIDDLE_ROW,
    WIN_BOTTOM_ROW,
    WIN_LEFT_COLUMN,
    WIN_MIDDLE_COLUMN,
    WIN_RIGHT_COLUMN,
    WIN_TOP_LEFT_DIAGONAL,
    WIN_TOP_RIGHT_DIAGONAL
} from "./Board.jsx";
import { NO_SYMBOL } from "./Cell.jsx";



function checkForWin(board) {
    let win_conditions = {
        [WIN_TOP_ROW] : [0, 1, 2],
        [WIN_MIDDLE_ROW] : [3, 4, 5],
        [WIN_BOTTOM_ROW] : [6, 7, 8],
        [WIN_LEFT_COLUMN] : [0, 3, 6],
        [WIN_MIDDLE_COLUMN] : [1, 4, 7],
        [WIN_RIGHT_COLUMN] : [2, 5, 8],
        [WIN_TOP_LEFT_DIAGONAL] : [0, 4, 8],
        [WIN_TOP_RIGHT_DIAGONAL] : [2, 4, 6],
    };
    let win_states = Object.keys(win_conditions);
    let win_state;
    let line;
    for (let i = 0; i < win_states.length; i++) {
        win_state = win_states[i];
        line = win_conditions[win_state];
        let prevCell = EMPTY;
        for (let j = 0; j < 3; j++) {//check line for win
            let currCell = board[line[j]];
            if (currCell == EMPTY) {//any cells empty in line then no win
                break;
            }

            if (j > 0) {//ensure prevCell has value
                if (currCell != prevCell) {//different cells in line then no win
                    break;
                }
                if (j == 2) {//then all cells equal so win
                    return win_state; //return win state on win
                }
            }
            prevCell = currCell;
        }
    }
    return null;//return null for no win
}

function Game() {
    const [board, setBoardState] = useState(Array(9).fill(EMPTY));//empty array used for board
    //board state
    const [isXNext, setIsXNext] = useState(true);//X goes first
    //turn state
    const [winPiece, setWinPiece] = useState(EMPTY);
    const [winState, setWinState] = useState(null);//no win state
    //set win conditions

    //on cell click 
    function onCellClick(index) {
        console.log("onCellClick: ",index);
        if (winState != null){return;}//current win so no pieces can be played
        console.log(winState);
        if (board[index] != EMPTY) { return; }//if cell not empty return
        let piece;
        if (isXNext) {
            piece = X_PIECE;
        }
        else {
            piece = O_PIECE;
        }

        board[index] = piece;
        let win_state = checkForWin(board);
        if (win_state != null) {//if win state
            setWinPiece(piece);
            setWinState(win_state);
        }

        let x_next = !(isXNext);
        setBoardState(board);
        setIsXNext(x_next);
    }

    return (
        <div className="game-body">
            <Replay_Menu/>
            <div className="game-header">
                {/*<div className="game-score">X: 0</div>*/}
                <div className="turn-indicator">{isXNext ? 'X' : 'O'}'s turn</div>
                {/*<div className="game-score">O: 0</div>*/}
            </div>
            <Board board={board} onCellClick={onCellClick} winState={winState}/>
        </div>
    );
}

export default Game;
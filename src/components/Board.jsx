import "../css/Board.css";
import {Cell,O_SYMBOL,X_SYMBOL,NO_SYMBOL} from "./Cell.jsx";
//import Replay_Menu from "./Replay-Menu.jsx";
//pieces
export const X_PIECE = 1
export const O_PIECE = 2;
export const EMPTY = 0;


//win states
export const WIN_TOP_ROW = 0;
export const WIN_MIDDLE_ROW = 1;
export const WIN_BOTTOM_ROW = 2;
export const WIN_LEFT_COLUMN = 3;
export const WIN_MIDDLE_COLUMN = 4;
export const WIN_RIGHT_COLUMN = 5;
export const WIN_TOP_LEFT_DIAGONAL = 6;
export const WIN_TOP_RIGHT_DIAGONAL = 7;



function pieceToSymbol(piece){
   if (piece == X_PIECE){
        return X_SYMBOL;
    }
    if (piece == O_PIECE){
        return O_SYMBOL;
    }
    return NO_SYMBOL;
}


export function Board({board, onCellClick, winState}){
    const cells = [];
    for (let i = 0;i < 9; i++){
        cells.push(
            <Cell
                symbol={pieceToSymbol(board[i])}
                key={i}
                onClick={() => {onCellClick(i)}}
                setable={(winState != null) ? false : true}//whether the state of the cell can be changed when clicked on 
            />
        )
    }

    //for win line attributes
    let win_line_attr = "";
    //if (winState != null){
    if (true){
        winState = "0";
        win_line_attr = ` win-line-${winState} show`
    }
    //displays board and cells
    return (
        <div className="tic-board">
            <div className={"win-line" + win_line_attr}></div>
            {cells}
        </div>
    );
}
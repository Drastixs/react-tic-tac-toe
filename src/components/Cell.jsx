import "../css/Cell.css";
import crossImg from "../assets/cross_aqua.png";
import noughtImg from "../assets/nought_aqua.png";
const placeHoldImg = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw";

export const X_SYMBOL = 0;
export const O_SYMBOL = 1;
export const NO_SYMBOL = 2;


export function Cell({symbol,onClick,setable}){
    let img_src = placeHoldImg;
    let isFilled = true;
    if (symbol == X_SYMBOL){
        img_src = crossImg;
    }
    else if (symbol == O_SYMBOL){
        img_src = noughtImg;
    }
    else {//NO_SYMBOL
        isFilled = false;
    }

    if (!setable){
        isFilled = true;//so the cell cannot be edited 
    }
    return (
        <div className={`tic-cell ${isFilled ? "filled" : ""}`} onClick={onClick}><img src={img_src}/></div> 
    )
}
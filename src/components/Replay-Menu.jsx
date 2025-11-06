import "../css/Replay-Menu.css";

export default function Replay_Menu({ title, onPlayAgain, onQuit }) {
    title = "X's Won";
    return (
        <div className="replay-background">
            <div className="replay-menu">
                <h2 className="replay-title">{title}</h2>
                <div className="replay-score-container">
                    <h3 className="replay-score-title">The current scores</h3>
                    <div className="replay-score-list">
                        <div className="replay-score-value">X: 0</div>
                        <div className="replay-score-value">O: 0</div>
                    </div>
                </div>
                <div className="replay-btn-list">
                    <button className="replay-play-btn">Play Again?</button>
                    <button className="replay-quit-btn">Quit</button>
                </div>
            </div>
        </div>
    )
}
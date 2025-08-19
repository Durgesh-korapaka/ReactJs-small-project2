import './index.css'

const ScoreCard = ({score, onClickPlayAgain}) => (
  <div className="scorecard">
    <img
      src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
      alt="trophy"
      className="trophy"
    />
    <p className="your-score">YOUR SCORE</p>
    <p className="final-score">{score}</p>
    <button type="button" className="play-again-btn" onClick={onClickPlayAgain}>
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
        alt="reset"
        className="reset-icon"
      />
      PLAY AGAIN
    </button>
  </div>
)

export default ScoreCard

import './index.css'

const Navbar = ({score, time}) => (
  <nav className="navbar">
    <img
      src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
      alt="website logo"
      className="logo"
    />
    <div className="score-time">
      <p className="score">
        Score: <span className="score-value">{score}</span>
      </p>
      <div className="timer-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
          alt="timer"
          className="timer-icon"
        />
        <p className="time">{time} sec</p>
      </div>
    </div>
  </nav>
)

export default Navbar

// Write your code here.
import './index.css'

const NavBar = props => {
  const {score, topScore, ended} = props
  const scorespartclassName = ended ? 'no-display' : 'nav-bar-scores-part'
  return (
    <div className="navbar">
      <div className="nav-bar-scores-part">
        <img
          className="logo"
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1 className="main-heading">Emoji Game</h1>
      </div>
      {ended ? (
        ''
      ) : (
        <div className={scorespartclassName}>
          <p className="score">{`Score: ${score}`}</p>
          <p className="score">{`Top Score: ${topScore}`}</p>
        </div>
      )}
    </div>
  )
}
export default NavBar

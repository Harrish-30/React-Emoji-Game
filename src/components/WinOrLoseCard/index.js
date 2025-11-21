// Write your code here.
import './index.css'

const WinOrLoseCard = props => {
  const {score, emojilist, playagainfunc} = props
  const resetgame = () => {
    playagainfunc()
  }
  const resulttext = score === emojilist.length ? 'You Won' : 'You Lose'
  const scoretext = score === emojilist.length ? 'Best Score' : 'Score'
  const imagesrc =
    score === emojilist.length
      ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
  return (
    <li className="result-card">
      <div className="result-card-text-part">
        <h1 className="result-heading">{resulttext}</h1>
        <p>{scoretext}</p>
        <p>{`${score}/12`}</p>
        <button type="button" className="play-again-btn" onClick={resetgame}>
          Play Again
        </button>
      </div>
      <img className="result-image" src={imagesrc} alt="win or lose" />
    </li>
  )
}
export default WinOrLoseCard

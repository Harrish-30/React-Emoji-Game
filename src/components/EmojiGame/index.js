// Write your code here.
import {Component} from 'react'
import './index.css'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import NavBar from '../NavBar'

class EmojiGame extends Component {
  constructor(props) {
    super(props)
    const {emojisList} = this.props
    this.state = {
      listofemojis: emojisList.map(emoji => ({...emoji, clicked: false})),
      score: 0,
      topScore: 0,
      gameended: false,
      clickedemojislist: [],
    }
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  onClickPlayAgain = () => {
    const {emojisList} = this.props
    this.setState({
      listofemojis: emojisList.map(emoji => ({...emoji, clicked: false})),
      score: 0,
      gameended: false,
      clickedemojislist: [],
    })
  }

  finishgameandsetTopScore = score => {
    this.setState(prevstate => ({
      topScore: score > prevstate.topScore ? score : prevstate.topScore,
    }))
  }

  onClickemoji = id => {
    const {clickedemojislist, listofemojis} = this.state
    const newshuffledemojis = this.shuffledEmojisList()
    const isemojipresent = clickedemojislist.includes(id)
    const clickedemojislistLength = clickedemojislist.length
    this.setState({listofemojis: newshuffledemojis})
    if (isemojipresent) {
      this.setState({gameended: true})
      this.finishgameandsetTopScore(clickedemojislistLength)
    } else if (clickedemojislistLength === listofemojis.length - 1) {
      this.setState({
        gameended: true,
        score: clickedemojislistLength + 1,
      })
      this.finishgameandsetTopScore(clickedemojislistLength + 1)
    } else {
      this.setState(prevstate => ({
        score: clickedemojislistLength + 1,
        clickedemojislist: [...prevstate.clickedemojislist, id],
      }))
    }
  }

  render() {
    const {listofemojis, gameended, score, topScore} = this.state
    return (
      <div className="bg">
        <NavBar score={score} topScore={topScore} ended={gameended} />
        <div className="emojis-container">
          <ul className="card">
            {gameended ? (
              <WinOrLoseCard
                score={score}
                emojilist={listofemojis}
                playagainfunc={this.onClickPlayAgain}
              />
            ) : (
              listofemojis.map(emoji => (
                <EmojiCard
                  key={emoji.id}
                  emojidetails={emoji}
                  clickfunc={this.onClickemoji}
                />
              ))
            )}
          </ul>
        </div>
      </div>
    )
  }
}
export default EmojiGame

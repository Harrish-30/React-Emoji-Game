// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {emojidetails, clickfunc} = props
  const {emojiUrl, emojiName, id} = emojidetails
  const clickemoji = () => {
    clickfunc(id)
  }
  return (
    <li>
      <button type="button" className="emoji-card" onClick={clickemoji}>
        <img className="emoji-image" src={emojiUrl} alt={emojiName} />
      </button>
    </li>
  )
}
export default EmojiCard

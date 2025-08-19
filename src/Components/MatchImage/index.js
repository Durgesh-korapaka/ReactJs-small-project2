import './index.css'

const MatchImage = ({imageUrl}) => (
  <div className="match-image-container">
    <img src={imageUrl} alt="match" className="match-image" />
  </div>
)

export default MatchImage

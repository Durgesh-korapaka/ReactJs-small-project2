import './index.css'

const Thumbnails = ({details, onClickThumbnail}) => {
  const {thumbnailUrl, imageUrl} = details

  const handleClick = () => {
    onClickThumbnail(imageUrl)
  }

  return (
    <li className="thumbnail-item">
      <button type="button" className="thumb-btn" onClick={handleClick}>
        <img src={thumbnailUrl} alt="thumbnail" className="thumbnail-img" />
      </button>
    </li>
  )
}

export default Thumbnails

import './index.css'

const SimilarProductItem = props => {
  const {productDetails} = props
  const {title, imageUrl, price, rating, brand} = productDetails

  return (
    <li className="similar-product-item">
      <img
        src={imageUrl}
        alt={`similar product ${title}`}
        className="similar-product-image"
      />
      <p className="similar-product-title">{title}</p>
      <p className="similar-product-brand">{brand}</p>
      <p className="similar-product-price">Rs {price}/-</p>
      <div className="rating-container">
        <p className="rating">{rating}</p>
        <img
          src="https://assets.ccbp.in/frontend/react-js/star-img.png"
          alt="star"
          className="star"
        />
      </div>
    </li>
  )
}

export default SimilarProductItem

import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import Header from '../Header'
import SimilarProductItem from '../SimilarProductItem'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class ProductItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    productData: {},
    similarProducts: [],
    quantity: 1,
  }

  componentDidMount() {
    this.getProductDetails()
  }

  getFormattedData = data => ({
    id: data.id,
    imageUrl: data.image_url,
    title: data.title,
    price: data.price,
    description: data.description,
    brand: data.brand,
    rating: data.rating,
    totalReviews: data.total_reviews,
    availability: data.availability,
  })

  getProductDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/products/${id}`, {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    })

    if (response.ok) {
      const data = await response.json()
      this.setState({
        productData: this.getFormattedData(data),
        similarProducts: data.similar_products.map(this.getFormattedData),
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onIncrement = () => {
    this.setState(prev => ({quantity: prev.quantity + 1}))
  }

  onDecrement = () => {
    this.setState(prev => ({
      quantity: prev.quantity > 1 ? prev.quantity - 1 : 1,
    }))
  }

  renderLoader = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => {
    const {history} = this.props

    return (
      <>
        <Header />
        <div className="failure-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
            alt="failure view"
          />
          <h1>Product Not Found</h1>
          <button
            type="button"
            onClick={() => history.replace('/products')}
          >
            Continue Shopping
          </button>
        </div>
      </>
    )
  }

  renderSuccessView = () => {
    const {productData, similarProducts, quantity} = this.state
    const {
      imageUrl,
      title,
      price,
      description,
      rating,
      totalReviews,
      availability,
      brand,
    } = productData

    return (
      <>
        <Header />
        <div className="product-details-success">
          <div className="product-details-container">
            <img src={imageUrl} alt="product" className="product-image" />
            <div>
              <h1>{title}</h1>
              <p className="price">Rs {price}/-</p>

              <div className="rating-container">
                <p className="rating">{rating}</p>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                  alt="star"
                  className="star"
                />
                <p>{totalReviews} Reviews</p>
              </div>

              <p className="description">{description}</p>
              <p>Available: {availability}</p>
              <p>Brand: {brand}</p>

              <div className="quantity-container">
                <button
                  type="button"
                  data-testid="minus"
                  onClick={this.onDecrement}
                >
                  <BsDashSquare />
                </button>
                <p>{quantity}</p>
                <button
                  type="button"
                  data-testid="plus"
                  onClick={this.onIncrement}
                >
                  <BsPlusSquare />
                </button>
              </div>

              <button type="button" className="add-to-cart-btn">
                ADD TO CART
              </button>
            </div>
          </div>

          <h1>Similar Products</h1>
          <ul className="similar-products-list">
            {similarProducts.map(each => (
              <SimilarProductItem
                key={each.id}
                productDetails={each}
              />
            ))}
          </ul>
        </div>
      </>
    )
  }

  render() {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      default:
        return null
    }
  }
}

export default ProductItemDetails

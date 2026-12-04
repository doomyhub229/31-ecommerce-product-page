import productThumbnail from '../assets/images/image-product-1-thumbnail.jpg'
import deleteIcon from '../assets/images/icon-delete.svg'

import formatPrice from '../utils/formatPrice'

function CartItem({ item, onRemoveItem }) {

    const totalPrice = item.price * item.quantity

    return (
        <li className="cart-item">

            {/* Product image */}
            <img
                src={productThumbnail}
                alt=""
                className="cart-item-image"
            />

            {/* Product information */}
            <div className="cart-item-info">

                <p className="cart-item-name">
                    {item.name}
                </p>

                <p className="cart-item-pricing">
                    {formatPrice.format(item.price)} × {item.quantity}

                    <strong className="cart-item-total">
                        <span className="sr-only">Total: </span>
                        {formatPrice.format(totalPrice)}
                    </strong>
                </p>

            </div>

            {/* Remove product */}
            <button
                type="button"
                className="cart-item-delete"
                aria-label={`Remove ${item.name} from cart`}
                onClick={() => onRemoveItem(item.id)}
            >
                <img src={deleteIcon} alt="" />
            </button>

        </li>
    )
}

export default CartItem

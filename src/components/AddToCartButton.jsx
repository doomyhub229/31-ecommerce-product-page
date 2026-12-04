import cartIcon from '../assets/images/icon-cart.svg'

function AddToCartButton({ quantity, onAddToCart }) {

    return (
        <button
            type="button"
            className="add-to-cart"
            disabled={quantity === 0}
            onClick={onAddToCart}
        >
            <img src={cartIcon} alt="" />

            <span>Add to cart</span>
        </button>
    )
}

export default AddToCartButton
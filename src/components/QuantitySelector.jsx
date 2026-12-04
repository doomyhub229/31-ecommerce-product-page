import minusIcon from '../assets/images/icon-minus.svg'
import plusIcon from '../assets/images/icon-plus.svg'

function QuantitySelector({
    quantity,
    onIncrease,
    onDecrease,
    increaseButtonRef
}) {

    function handleDecrease(event) {

        if (
            quantity === 1 &&
            document.activeElement === event.currentTarget
        ) {
            increaseButtonRef.current?.focus()
        }

        onDecrease()
    }

    return (
        <div
            className="quantity-selector"
            role="group"
            aria-label="Product quantity"
        >

            {/* Decrease quantity */}
            <button
                type="button"
                className="quantity-decrease"
                aria-label="Decrease quantity"
                onClick={handleDecrease}
                disabled={quantity === 0}
            >
                <img src={minusIcon} alt="" />
            </button>

            {/* Current quantity */}
            <span
                className="quantity-value"
                aria-live="polite"
                aria-atomic="true"
            >
                <span className="sr-only">Quantity: </span>
                {quantity}
            </span>

            {/* Increase quantity */}
            <button
                ref={increaseButtonRef}
                type="button"
                className="quantity-increase"
                aria-label="Increase quantity"
                onClick={onIncrease}
            >
                <img src={plusIcon} alt="" />
            </button>

        </div>
    )
}

export default QuantitySelector
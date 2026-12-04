import { useState, useRef } from 'react'

import QuantitySelector from './QuantitySelector'
import AddToCartButton from './AddToCartButton'

import formatPrice from '../utils/formatPrice'

function ProductDetails({
    product,
    onAddToCart
}) {

    const [quantity, setQuantity] = useState(0)

    const increaseButtonRef = useRef(null)

    // Increase quantity

    function increaseQuantity() {

        setQuantity(prev => prev + 1)
    }

    // Decrease quantity

    function decreaseQuantity() {

        setQuantity(prev => Math.max(0, prev - 1))
    }

    // Calculate discounted price

    const finalPrice =
        product.originalPrice *
        (1 - product.discount / 100)

    // Add product to cart

    function handleAddToCart() {

        if (
            !Number.isInteger(quantity) ||
            quantity <= 0
        ) return

        const newItem = {

            id: product.id,
            name: product.name,
            price: finalPrice,
            quantity: quantity

        }

        onAddToCart(newItem)

        increaseButtonRef.current?.focus()

        setQuantity(0)
    }

    return (
        <section
            className="product-details"
            aria-labelledby="product-title"
        >

            {/* Company */}

            <p className="product-company">
                {product.company}
            </p>

            {/* Product Title */}

            <h1
                id="product-title"
                className="product-title"
            >
                {product.name}
            </h1>

            {/* Description */}

            <p className="product-description">
                {product.description}
            </p>

            {/* Pricing */}

            <div className="product-pricing">

                <div className="current-price">

                    <p className="final-price">

                        <span className="sr-only">
                            Current price:
                        </span>

                        {formatPrice.format(finalPrice)}

                    </p>

                    <p className="discount">

                        <span className="sr-only">
                            Discount:
                        </span>

                        {product.discount}%

                    </p>

                </div>

                <p className="original-price">

                    <span className="sr-only">
                        Original price:
                    </span>

                    <s>
                        {formatPrice.format(
                            product.originalPrice
                        )}
                    </s>

                </p>

            </div>

            {/* Product Actions */}

            <div className="product-actions">

                <QuantitySelector
                    quantity={quantity}
                    onIncrease={increaseQuantity}
                    onDecrease={decreaseQuantity}
                    increaseButtonRef={increaseButtonRef}
                />

                <AddToCartButton
                    quantity={quantity}
                    onAddToCart={handleAddToCart}
                />

            </div>

        </section>
    )
}

export default ProductDetails

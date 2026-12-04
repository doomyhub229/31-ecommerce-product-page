import CartItem from './CartItem'

function Cart({ cartItems = [], onRemoveItem }) {

    const isEmpty = cartItems.length === 0

    return (
        <section
            className="cart"
            id="shopping-cart"
            aria-labelledby="cart-title"
        >
            <h2 id="cart-title" className="cart-title">
                Cart
            </h2>

            <div className="cart-content">
                {isEmpty ? (
                    <p className="cart-empty">
                        Your cart is empty.
                    </p>
                ) : (
                    <ul className="cart-list">
                        {cartItems.map(item => (
                            <CartItem
                                key={item.id}
                                item={item}
                                onRemoveItem={onRemoveItem}
                            />
                        ))}
                    </ul>
                )}
            </div>
        </section>
    )
}

export default Cart
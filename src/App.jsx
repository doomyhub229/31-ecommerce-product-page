import './App.css'

import Header from './components/Header'
import ProductGallery from './components/ProductGallery'
import ProductDetails from './components/ProductDetails'

import useCart from './hooks/useCart'
import product from './data/product'

function App() {

    const {
        cartItems,
        cartAnnouncement,
        totalQuantity,
        addToCart,
        removeFromCart
    } = useCart()

    return (
        <>
            <Header
                cartItems={cartItems}
                totalQuantity={totalQuantity}
                onRemoveItem={removeFromCart}
            />

            <main>
                <ProductGallery />

                <ProductDetails
                    product={product}
                    onAddToCart={addToCart}
                />
            </main>

            {/* Cart accessibility announcements */}
            <p
                className="sr-only"
                role="status"
                aria-atomic="true"
            >
                {cartAnnouncement && (
                    <span key={cartAnnouncement.id}>
                        {cartAnnouncement.message}
                    </span>
                )}
            </p>
        </>
    )
}

export default App
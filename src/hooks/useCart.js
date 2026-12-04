import { useState } from 'react'

function useCart() {

    const [cartItems, setCartItems] = useState([])
    const [cartAnnouncement, setCartAnnouncement] = useState(null)

    // Accessibility announcements
    function announceCart(message) {

        setCartAnnouncement(prev => ({
            message,
            id: (prev?.id ?? 0) + 1
        }))
    }

    // Add product to cart
    function addToCart(newItem) {

        if (
            !Number.isInteger(newItem.quantity) ||
            newItem.quantity <= 0
        ) return

        setCartItems(prev => {

            const existingItem = prev.find(
                item => item.id === newItem.id
            )

            if (existingItem) {
                return prev.map(item =>
                    item.id === newItem.id
                        ? {
                            ...item,
                            quantity: item.quantity + newItem.quantity
                        }
                        : item
                )
            }

            return [...prev, newItem]
        })

        announceCart(
            `${newItem.quantity} ${
                newItem.quantity === 1 ? "item" : "items"
            } added to cart.`
        )
    }

    // Remove product from cart
    function removeFromCart(id) {

        setCartItems(prev =>
            prev.filter(item => item.id !== id)
        )

        announceCart("Product removed from cart.")
    }

    // Calculate total quantity
    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    )

    return {
        cartItems,
        cartAnnouncement,
        totalQuantity,
        addToCart,
        removeFromCart
    }
}

export default useCart
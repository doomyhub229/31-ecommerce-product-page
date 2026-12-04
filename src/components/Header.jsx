import { useState, useRef, useEffect } from 'react'

import logo from '../assets/images/logo.svg'
import menuIcon from '../assets/images/icon-menu.svg'
import cartIcon from '../assets/images/icon-cart.svg'
import avatar from '../assets/images/image-avatar.png'

import Navigation from './Navigation'
import Cart from './Cart'

function Header({
    cartItems,
    totalQuantity,
    onRemoveItem
}) {

    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isCartOpen, setIsCartOpen] = useState(false)

    const cartButtonRef = useRef(null)
    const menuButtonRef = useRef(null)

    // Close mobile navigation on desktop

    useEffect(() => {

        const desktopMedia = window.matchMedia(
            "(min-width: 1024px)"
        )

        function handleResize(event) {

            if (event.matches) {
                setIsMenuOpen(false)
            }
        }

        desktopMedia.addEventListener(
            "change",
            handleResize
        )

        return () => {

            desktopMedia.removeEventListener(
                "change",
                handleResize
            )
        }

    }, [])

    // Open navigation

    function openMenu() {

        setIsCartOpen(false)
        setIsMenuOpen(true)
    }

    // Close navigation

    function closeMenu() {

        setIsMenuOpen(false)
    }

    // Restore focus after navigation closes

    function restoreMenuFocus() {

        const isDesktop = window.matchMedia(
            "(min-width: 1024px)"
        ).matches

        if (isDesktop) {

            cartButtonRef.current?.focus()

        } else {

            menuButtonRef.current?.focus()
        }
    }

    // Remove product from cart

    function removeFromCart(id) {

        onRemoveItem(id)
        cartButtonRef.current?.focus()
    }

    // Close cart using Escape

    function handleCartKeyDown(event) {

        if (
            event.key === "Escape" &&
            isCartOpen &&
            !isMenuOpen
        ) {

            event.preventDefault()

            setIsCartOpen(false)

            cartButtonRef.current?.focus()
        }
    }

    return (
        <header
            className="header"
            onKeyDown={handleCartKeyDown}
        >

            {/* Header Left */}

            <div className="header-left">

                <button
                    ref={menuButtonRef}
                    type="button"
                    className="menu-toggle"
                    aria-label="Open navigation"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    aria-haspopup="dialog"
                    onClick={openMenu}
                >

                    <img src={menuIcon} alt="" />

                </button>

                <img
                    src={logo}
                    alt="Sneakers"
                    className="logo"
                />

                <Navigation
                    isOpen={isMenuOpen}
                    onClose={closeMenu}
                    onAfterClose={restoreMenuFocus}
                />

            </div>

            {/* Header Right */}

            <div className="header-right">

                <button
                    ref={cartButtonRef}
                    type="button"
                    className="cart-toggle"
                    aria-label={`Shopping cart, ${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`}
                    aria-expanded={isCartOpen}
                    aria-controls={
                        isCartOpen
                            ? "shopping-cart"
                            : undefined
                    }
                    onClick={() =>
                        setIsCartOpen(prev => !prev)
                    }
                >

                    <img src={cartIcon} alt="" />

                    {totalQuantity > 0 && (

                        <span
                            className="cart-badge"
                            aria-hidden="true"
                        >
                            {totalQuantity}
                        </span>

                    )}

                </button>

                <img
                    src={avatar}
                    alt="User avatar"
                    className="avatar"
                />

            </div>

            {/* Shopping Cart */}

            {isCartOpen && (

                <Cart
                    cartItems={cartItems}
                    onRemoveItem={removeFromCart}
                />

            )}

        </header>
    )
}

export default Header
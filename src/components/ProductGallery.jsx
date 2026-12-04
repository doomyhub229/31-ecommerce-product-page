import { useState, useEffect, useRef } from 'react'

import productImages from '../data/productImages'
import ProductThumbnails from './ProductThumbnails'
import Lightbox from './Lightbox'

import previousIcon from '../assets/images/icon-previous.svg'
import nextIcon from '../assets/images/icon-next.svg'

function ProductGallery() {

    const [activeIndex, setActiveIndex] = useState(0)
    const [isLightboxOpen, setIsLightboxOpen] = useState(false)

    const galleryButtonRef = useRef(null)
    const mobileNextRef = useRef(null)

    // Responsive lightbox behavior
    useEffect(() => {

        const desktopMedia = window.matchMedia(
            "(min-width: 1024px)"
        )

        function handleResize(event) {

            if (!event.matches) {
                setIsLightboxOpen(false)
            }
        }

        desktopMedia.addEventListener("change", handleResize)

        return () => {
            desktopMedia.removeEventListener("change", handleResize)
        }

    }, [])

    // Next image
    function nextImage() {

        setActiveIndex(prev =>
            (prev + 1) % productImages.length
        )
    }

    // Previous image
    function previousImage() {

        setActiveIndex(prev =>
            (prev - 1 + productImages.length) %
            productImages.length
        )
    }

    // Open lightbox
    function openLightbox() {

        setIsLightboxOpen(true)
    }

    // Close lightbox
    function closeLightbox() {

        setIsLightboxOpen(false)
    }

    // Restore focus after closing lightbox
    function restoreGalleryFocus() {

        const isDesktop = window.matchMedia(
            "(min-width: 1024px)"
        ).matches

        if (isDesktop) {
            galleryButtonRef.current?.focus()
        } else {
            mobileNextRef.current?.focus()
        }
    }

    // Keyboard navigation
    function handleKeyDown(event) {

        if (event.key === "ArrowRight") {
            event.preventDefault()
            nextImage()
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault()
            previousImage()
        }
    }

    return (
        <section
            className="product-gallery"
            aria-label="Product images"
            onKeyDown={handleKeyDown}
        >

            <div className="gallery-main">

                {/* Mobile image */}

                <img
                    src={productImages[activeIndex].src}
                    alt={productImages[activeIndex].alt}
                    className="product-image gallery-mobile-image"
                />

                {/* Desktop image */}

                <button
                    ref={galleryButtonRef}
                    type="button"
                    className="gallery-image-button"
                    aria-label={`Open enlarged image ${activeIndex + 1}: ${productImages[activeIndex].alt}`}
                    aria-haspopup="dialog"
                    onClick={openLightbox}
                >
                    <img
                        src={productImages[activeIndex].src}
                        alt=""
                        className="product-image"
                    />
                </button>

                {/* Previous image */}

                <button
                    type="button"
                    className="gallery-previous"
                    aria-label="Previous image"
                    onClick={previousImage}
                >
                    <img src={previousIcon} alt="" />
                </button>

                {/* Next image */}

                <button
                    ref={mobileNextRef}
                    type="button"
                    className="gallery-next"
                    aria-label="Next image"
                    onClick={nextImage}
                >
                    <img src={nextIcon} alt="" />
                </button>

            </div>

            {/* Product thumbnails */}

            <ProductThumbnails
                images={productImages}
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
            />

            {/* Lightbox */}

            <Lightbox
                isOpen={isLightboxOpen}
                onClose={closeLightbox}
                onAfterClose={restoreGalleryFocus}
                images={productImages}
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
                onNext={nextImage}
                onPrevious={previousImage}
            />

            {/* Accessibility announcements */}

            <p
                className="sr-only"
                aria-live="polite"
                aria-atomic="true"
            >
                {!isLightboxOpen &&
                    `Image ${activeIndex + 1} of ${productImages.length}`
                }
            </p>

        </section>
    )
}

export default ProductGallery
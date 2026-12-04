import useNativeDialog from '../hooks/useNativeDialog'

import ProductThumbnails from './ProductThumbnails'

import closeIcon from '../assets/images/icon-close.svg'
import previousIcon from '../assets/images/icon-previous.svg'
import nextIcon from '../assets/images/icon-next.svg'

function Lightbox({
    isOpen,
    onClose,
    onAfterClose,
    images,
    activeIndex,
    onSelect,
    onNext,
    onPrevious
}) {

    const { dialogRef, closeButtonRef } = useNativeDialog(isOpen)

    // Keyboard navigation
    function handleKeyDown(event) {

        if (event.key === "ArrowRight") {

            event.preventDefault()
            event.stopPropagation()

            onNext()
        }

        if (event.key === "ArrowLeft") {

            event.preventDefault()
            event.stopPropagation()

            onPrevious()
        }
    }

    // Restore focus after dialog closes
    function handleDialogClose() {

        onClose()
        onAfterClose()
    }

    return (
        <dialog
            ref={dialogRef}
            className="lightbox-dialog"
            aria-label="Product image gallery"
            onClose={handleDialogClose}
            onKeyDown={handleKeyDown}
        >

            <div className="lightbox-content">

                {/* Close button */}

                <button
                    ref={closeButtonRef}
                    type="button"
                    className="lightbox-close"
                    aria-label="Close image gallery"
                    onClick={onClose}
                >
                    <img src={closeIcon} alt="" />
                </button>

                {/* Main image */}

                <div className="lightbox-main">

                    <img
                        src={images[activeIndex].src}
                        alt={images[activeIndex].alt}
                        className="lightbox-image"
                    />

                    {/* Previous image */}

                    <button
                        type="button"
                        className="lightbox-previous"
                        aria-label="Previous image"
                        onClick={onPrevious}
                    >
                        <img src={previousIcon} alt="" />
                    </button>

                    {/* Next image */}

                    <button
                        type="button"
                        className="lightbox-next"
                        aria-label="Next image"
                        onClick={onNext}
                    >
                        <img src={nextIcon} alt="" />
                    </button>

                </div>

                {/* Product thumbnails */}

                <ProductThumbnails
                    images={images}
                    activeIndex={activeIndex}
                    onSelect={onSelect}
                />

                {/* Accessibility announcements */}

                <p
                    className="sr-only"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    Image {activeIndex + 1} of {images.length}
                </p>

            </div>

        </dialog>
    )
}

export default Lightbox

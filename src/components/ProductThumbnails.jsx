function ProductThumbnails({
    images,
    activeIndex,
    onSelect
}) {

    return (
        <div
            className="product-thumbnails"
            role="group"
            aria-label="Product image thumbnails"
        >
            {images.map((image, index) => (
                <button
                    key={image.id}
                    type="button"
                    className={`thumbnail-button ${
                        activeIndex === index ? "active" : ""
                    }`}
                    aria-label={`Show image ${index + 1}: ${image.alt}`}
                    aria-pressed={activeIndex === index}
                    onClick={() => onSelect(index)}
                >
                    <img
                        src={image.thumbnail}
                        alt=""
                    />
                </button>
            ))}
        </div>
    )
}

export default ProductThumbnails

# Frontend Mentor - E-commerce product page solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6). Frontend Mentor challenges help developers improve their coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
  - [Features](#features)
  - [Lighthouse results](#lighthouse-results)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Project structure](#project-structure)
  - [What I learned](#what-i-learned)
  - [Accessibility](#accessibility)
  - [Code refactoring](#code-refactoring)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size.
- See hover and focus states for interactive elements.
- Open and close the mobile navigation menu.
- Open a lightbox gallery by clicking on the large product image on desktop.
- Switch between product images using thumbnail buttons.
- Navigate through product images using previous and next buttons.
- Increase and decrease the product quantity.
- Add products to the shopping cart.
- View the shopping cart and remove products from it.
- Navigate interactive elements using the keyboard.

### Screenshot

**Desktop**

![Desktop screenshot](./screenshots/desktop.jpg)

**Tablet**

![Tablet screenshot](./screenshots/tablet.jpg)

**Mobile**

![Mobile screenshot](./screenshots/mobile.jpg)

### Links

- Repository URL: [GitHub Repository](https://github.com/doomyhub229/31-ecommerce-product-page)
- Live Site URL: [Live Demo](https://doomyhub229.github.io/31-ecommerce-product-page/)

### Features

- Responsive mobile-first design.
- Mobile, tablet, and desktop layouts.
- Reusable React components.
- Interactive mobile navigation menu.
- Native HTML dialog elements.
- Product image gallery with four images.
- Previous and next image navigation.
- Circular image navigation.
- Interactive product thumbnails.
- Active thumbnail highlighting.
- Desktop lightbox gallery.
- Synchronized gallery and lightbox state.
- Product quantity selector.
- Dynamic shopping cart.
- Automatic cart quantity aggregation.
- Dynamic shopping cart badge.
- Product removal functionality.
- Automatic price and discount calculations.
- Reusable currency formatting utility.
- Custom React hooks.
- Functional state updates.
- Keyboard navigation.
- Focus management and restoration.
- Screen reader announcements.
- Reduced motion support.
- CSS custom properties and design tokens.
- SEO metadata and robots.txt.
- Automated deployment using GitHub Actions.

### Lighthouse results

The deployed website was tested using Google Chrome Lighthouse.

| Category | Score |
|---|---:|
| Performance | 97/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |
| Average | 99.25/100 |

All four categories achieved scores in the green range.

These results represent a Lighthouse audit of the deployed website. Scores may vary depending on the device, network conditions, browser, and testing environment.

Automated accessibility scores do not guarantee full WCAG compliance.

## My process

### Built with

- Semantic HTML5 markup
- CSS3
- CSS custom properties
- CSS Design Tokens
- Flexbox
- CSS Grid
- Mobile-first workflow
- Responsive Media Queries
- JavaScript (ES6+)
- JSX
- [React](https://react.dev/) - JavaScript library
- [Vite](https://vite.dev/) - Frontend build tool
- React Hooks
- Custom React Hooks
- Native HTML Dialog API
- Internationalization API
- ESLint
- Google Lighthouse
- Git and GitHub
- GitHub Actions
- GitHub Pages
- Visual Studio Code

### Project structure

```text
31-ecommerce-product-page/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── robots.txt
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Navigation.jsx
│   │   ├── Cart.jsx
│   │   ├── CartItem.jsx
│   │   ├── ProductGallery.jsx
│   │   ├── ProductThumbnails.jsx
│   │   ├── Lightbox.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── QuantitySelector.jsx
│   │   └── AddToCartButton.jsx
│   ├── data/
│   │   ├── product.js
│   │   └── productImages.js
│   ├── hooks/
│   │   ├── useCart.js
│   │   └── useNativeDialog.js
│   ├── utils/
│   │   └── formatPrice.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── screenshots/
│   ├── desktop.jpg
│   ├── tablet.jpg
│   └── mobile.jpg
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### What I learned

This project helped me strengthen my understanding of React, state management, component architecture, reusable logic, accessibility, and responsive web development through a practical e-commerce application.

#### React Component Architecture

I learned how to divide a more complex application into smaller components with separate responsibilities.

The application separates the user interface, product data, shopping cart logic, dialog management, and reusable utilities.

```jsx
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
```

This helped me understand how components communicate through props and callback functions.

#### State Management with useState

I used the useState hook to manage product quantities, selected images, shopping cart items, navigation visibility, and lightbox visibility.

```jsx
const [quantity, setQuantity] = useState(0)

const [activeIndex, setActiveIndex] = useState(0)

const [isLightboxOpen, setIsLightboxOpen] = useState(false)
```

I also practiced functional state updates to calculate new state values from previous state.

```jsx
function increaseQuantity() {
    setQuantity(prev => prev + 1)
}

function decreaseQuantity() {
    setQuantity(prev => Math.max(0, prev - 1))
}
```

Using Math.max() prevents the product quantity from becoming negative.

#### Lifting State Up

I learned how to share state between components by moving ownership of that state to a common parent.

The shopping cart state is managed through a custom hook in App.jsx and passed to the components that need it.

```jsx
const {
    cartItems,
    totalQuantity,
    addToCart,
    removeFromCart
} = useCart()
```

ProductDetails can add products to the cart, while Header and Cart display the updated cart information.

This helped me understand the single source of truth principle and unidirectional data flow in React.

#### Custom Hooks

One of the most important concepts I practiced was creating custom React hooks.

I extracted shopping cart logic into a reusable useCart hook.

```jsx
function useCart() {
    const [cartItems, setCartItems] = useState([])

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
                            quantity:
                                item.quantity + newItem.quantity
                        }
                        : item
                )
            }

            return [...prev, newItem]
        })
    }

    function removeFromCart(id) {
        setCartItems(prev =>
            prev.filter(item => item.id !== id)
        )
    }

    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    )

    return {
        cartItems,
        totalQuantity,
        addToCart,
        removeFromCart
    }
}
```

This simplified example demonstrates the core shopping cart logic. The complete implementation also includes screen reader announcements.

I learned how custom hooks separate stateful logic from presentation components and improve maintainability.

#### JavaScript Array Methods

I practiced using JavaScript array methods in a real application.

The find() method checks whether a product already exists in the shopping cart.

```jsx
const existingItem = prev.find(
    item => item.id === newItem.id
)
```

The map() method updates the quantity of an existing product without mutating the original array.

```jsx
return prev.map(item =>
    item.id === newItem.id
        ? {
            ...item,
            quantity: item.quantity + newItem.quantity
        }
        : item
)
```

The filter() method removes products from the shopping cart.

```jsx
setCartItems(prev =>
    prev.filter(item => item.id !== id)
)
```

The reduce() method calculates the total quantity of products.

```jsx
const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
)
```

These examples helped me understand immutable state updates and the practical differences between array methods.

#### Product Gallery and Circular Navigation

I learned how to create an interactive product image gallery using React state and JavaScript arithmetic.

```jsx
function nextImage() {
    setActiveIndex(
        prev => (prev + 1) % productImages.length
    )
}

function previousImage() {
    setActiveIndex(
        prev =>
            (prev - 1 + productImages.length) %
            productImages.length
    )
}
```

The modulo operator allows the gallery to return to the first image after reaching the last image.

It also allows backward navigation from the first image to the last image.

#### Dynamic Rendering and React Keys

I used the map() method to render product thumbnails dynamically.

```jsx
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
        <img src={image.thumbnail} alt="" />
    </button>
))}
```

This helped me understand dynamic class names, conditional rendering, unique React keys, and accessible interactive elements.

#### Native HTML Dialogs

I learned how to use the native HTML dialog element instead of manually creating modal behavior using ordinary div elements.

```jsx
<dialog
    ref={dialogRef}
    aria-label="Product image gallery"
    onClose={handleDialogClose}
>
    {/* Dialog content */}
</dialog>
```

The showModal() method opens the dialog as a modal and makes the background content inert.

```jsx
dialog.showModal()
```

The close() method closes the dialog.

```jsx
dialog.close()
```

Native dialogs provide useful browser behavior for modal accessibility, including Escape key handling and background interaction management.

#### Reusable Dialog Management

During the refactoring process, I extracted shared dialog logic into a custom useNativeDialog hook.

```jsx
import { useEffect, useRef } from 'react'

function useNativeDialog(isOpen) {
    const dialogRef = useRef(null)
    const closeButtonRef = useRef(null)

    useEffect(() => {
        const dialog = dialogRef.current

        if (!dialog) return

        if (isOpen && !dialog.open) {
            dialog.showModal()
            closeButtonRef.current?.focus()
        } else if (!isOpen && dialog.open) {
            dialog.close()
        }
    }, [isOpen])

    return {
        dialogRef,
        closeButtonRef
    }
}

export default useNativeDialog
```

Both Navigation and Lightbox can reuse the same hook.

```jsx
const { dialogRef, closeButtonRef } =
    useNativeDialog(isOpen)
```

This helped me understand the DRY principle: Don't Repeat Yourself.

#### Side Effects and Cleanup Functions

I used useEffect to synchronize React state with browser APIs and manage responsive behavior.

```jsx
useEffect(() => {
    const desktopMedia = window.matchMedia(
        "(min-width: 1024px)"
    )

    function handleResize(event) {
        if (!event.matches) {
            setIsLightboxOpen(false)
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
```

This prevents the desktop lightbox from remaining open when switching to a smaller viewport.

I also learned why cleanup functions are important when working with browser event listeners.

#### DOM References with useRef

I used useRef to access DOM elements and manage keyboard focus.

```jsx
const galleryButtonRef = useRef(null)
```

```jsx
galleryButtonRef.current?.focus()
```

Focus management improves the keyboard navigation experience by returning users to a relevant interactive element after closing a dialog.

#### Price Calculations

I practiced calculating product prices dynamically from product data.

```jsx
const finalPrice =
    product.originalPrice *
    (1 - product.discount / 100)
```

I also calculated the total price of products in the shopping cart.

```jsx
const totalPrice = item.price * item.quantity
```

This helped me separate product data from business logic.

#### Reusable Currency Formatting

I created a reusable utility for formatting prices using the JavaScript Internationalization API.

```js
const formatPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
})

export default formatPrice
```

The utility can be imported into multiple components.

```jsx
import formatPrice from '../utils/formatPrice'
```

```jsx
formatPrice.format(finalPrice)
```

This avoids duplicated formatting logic and keeps currency formatting consistent throughout the application.

#### CSS Custom Properties and Design System

I used CSS custom properties to create a consistent design system.

The design system includes:

- Color palette.
- Typography.
- Font weights.
- Font sizes.
- Line heights.
- Spacing values.
- Border radius values.
- Shadows.
- Transitions.
- Layout constraints.
- Z-index values.

```css
:root {
    --color-white: #FFFFFF;
    --color-grey-950: #1D2026;
    --color-grey-500: #69707D;
    --color-orange-500: #FF7E1B;
    --color-orange-300: #FFAB6A;
    --color-orange-accessible: #B84C00;
}
```

Using design tokens makes the interface more consistent and easier to maintain.

#### CSS Grid and Flexbox

I improved my understanding of responsive layouts by combining CSS Grid and Flexbox.

CSS Grid is used for the product layout and image thumbnails.

```css
.product-thumbnails {
    grid-template-columns: repeat(4, minmax(0, 1fr));
}
```

Flexbox is used for navigation, pricing, shopping cart items, quantity controls, and button alignment.

#### Responsive breakpoints

| Device | Viewport width |
|---|---|
| Mobile | Below 768px |
| Tablet | 768px – 1023px |
| Desktop | 1024px and above |

The application follows a mobile-first workflow, with additional layouts introduced through responsive media queries.

### Accessibility

Accessibility was an important part of the development process.

I implemented and practiced:

- Semantic HTML elements.
- Accessible button labels.
- Native HTML dialogs.
- Visible keyboard focus indicators.
- Keyboard navigation using Tab and Shift + Tab.
- Button activation using Enter and Space.
- Image navigation using arrow keys.
- Dialog closing using Escape.
- Focus management when opening dialogs.
- Focus restoration after closing dialogs.
- Background interaction prevention during modal dialogs.
- Accessible image alternative text.
- Dynamic screen reader announcements.
- aria-expanded for expandable interfaces.
- aria-pressed for selected thumbnails.
- aria-live for dynamic content.
- Reduced motion support.
- Responsive layouts at different viewport sizes.

I used both automated Lighthouse audits and manual browser testing.

The deployed website achieved a Lighthouse Accessibility score of 100/100. However, automated testing does not replace comprehensive manual accessibility testing.

### Code refactoring

After completing the main functionality, I refactored the application to improve code quality and maintainability.

The refactoring process included:

- Removing duplicated CSS design tokens.
- Consolidating redundant CSS declarations.
- Improving CSS organization.
- Standardizing code formatting.
- Extracting shared dialog logic into useNativeDialog.
- Centralizing currency formatting in formatPrice.js.
- Removing unused Vite template assets.
- Improving project documentation.
- Preserving the existing design and functionality.

#### CSS refactoring results

| Metric | Before | After |
|---|---:|---:|
| App.css lines | 1,458 | 1,057 |
| Lines removed | — | 401 |
| Line count reduction | — | 27.5% |

The reduction includes formatting changes and the removal of redundant code. A smaller line count alone does not necessarily indicate better performance.

This process helped me understand the importance of clean code, reusable logic, separation of concerns, and maintainable project architecture.

### Continued development

In future projects, I want to continue improving my knowledge of:

- Advanced React Hooks
- Advanced Custom Hooks
- React Router
- Context API
- useReducer
- Global state management
- REST API integration
- Asynchronous JavaScript
- Loading and error states
- Form handling and validation
- TypeScript
- React Testing Library
- Vitest
- Automated accessibility testing
- End-to-end testing
- Web accessibility
- Performance optimization
- Scalable component architecture
- Continuous Integration and Continuous Deployment

My main goal is to become a professional Frontend Developer capable of building modern, responsive, accessible, scalable, and maintainable web applications independently.

### Useful resources

- [React Documentation](https://react.dev/) - Official documentation for React components, hooks, and state management.
- [React Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) - Learning how to extract and reuse stateful logic.
- [MDN Web Docs](https://developer.mozilla.org/) - Documentation for HTML, CSS, JavaScript, and browser APIs.
- [HTML Dialog Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog) - Native dialog functionality and accessibility.
- [Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) - Currency and number formatting.
- [Vite Documentation](https://vite.dev/guide/) - Development environment and production builds.
- [CSS-Tricks Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/) - A reference for CSS Grid layouts.
- [Frontend Mentor](https://www.frontendmentor.io/) - Practical frontend development challenges.
- [W3C Web Accessibility Initiative](https://www.w3.org/WAI/) - Resources for improving web accessibility.
- [Google Lighthouse](https://developer.chrome.com/docs/lighthouse/) - Website quality and performance auditing.
- [GitHub Actions Documentation](https://docs.github.com/en/actions) - Automated workflows and deployment.
- [GitHub Pages Documentation](https://docs.github.com/en/pages) - Static website hosting.

### AI Collaboration

I used ChatGPT as a learning assistant, technical mentor, and code reviewer throughout this project.

The main purpose of AI collaboration was to improve my understanding of React and frontend development rather than simply generate a complete solution.

ChatGPT helped me with:

- Planning the project structure.
- Organizing reusable React components.
- Understanding React Hooks and their responsibilities.
- Understanding state management and lifting state up.
- Implementing shopping cart functionality.
- Creating reusable custom hooks.
- Understanding immutable state updates.
- Implementing product image navigation.
- Building an accessible lightbox gallery.
- Understanding native HTML dialogs.
- Managing keyboard navigation and focus restoration.
- Improving responsive layouts.
- Reviewing and debugging my code.
- Refactoring duplicated CSS and JavaScript logic.
- Improving SEO metadata.
- Understanding Lighthouse reports.
- Preparing the production build.
- Configuring GitHub Actions.
- Preparing project documentation.

I followed a step-by-step learning approach, writing and modifying code, receiving feedback, and testing the implementation locally.

AI also provided code examples, complete components, and a refactored version of the project when needed.

The most useful part of this collaboration was receiving technical explanations alongside practical code reviews.

AI-generated suggestions required manual testing and verification in the browser before being accepted into the final project.

## Getting started

### Prerequisites

- Node.js 22.12+ within the Node.js 22 release line
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/doomyhub229/31-ecommerce-product-page.git
```

Navigate to the project directory:

```bash
cd 31-ecommerce-product-page
```

### Installation

Install the project dependencies:

```bash
npm ci
```

### Development server

Start the local development server:

```bash
npm run dev
```

### Code quality

Run ESLint to check the project for linting issues:

```bash
npm run lint
```

### Production build

Generate an optimized production build:

```bash
npm run build
```

The production files are generated inside the dist directory.

### Preview production build

Preview the production version locally:

```bash
npm run preview
```

### Build status

The production build completed successfully using Vite.

The project passed local ESLint and production build checks before deployment.

The GitHub Actions workflow also includes ESLint and production build verification before publishing the website.

## Deployment

The application is deployed using GitHub Pages and GitHub Actions.

### Vite configuration

The base property is configured to support deployment inside a GitHub Pages repository subdirectory.

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    base: '/31-ecommerce-product-page/',
})
```

### GitHub Actions workflow

The deployment workflow is located in:

```text
.github/workflows/deploy.yml
```

The automated workflow performs the following steps:

1. Checks out the repository.
2. Configures Node.js.
3. Installs project dependencies.
4. Runs ESLint.
5. Generates the production build.
6. Configures GitHub Pages.
7. Uploads the production artifact.
8. Deploys the application.

The website is automatically rebuilt and deployed whenever changes are pushed to the main branch and the workflow completes successfully.

### Live website

[View the deployed application](https://doomyhub229.github.io/31-ecommerce-product-page/)

## Author

- Frontend Mentor - [@doomyhub229](https://www.frontendmentor.io/profile/doomyhub229)
- GitHub - [@doomyhub229](https://github.com/doomyhub229)

## Acknowledgments

Thanks to Frontend Mentor for providing realistic frontend development challenges and an opportunity to practice modern web development.

Special thanks to ChatGPT for providing technical explanations, code reviews, refactoring assistance, and guidance throughout the learning process.

---

Built with React, Vite, JavaScript, and CSS.

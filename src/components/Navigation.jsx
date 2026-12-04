import useNativeDialog from '../hooks/useNativeDialog'

import closeIcon from '../assets/images/icon-close.svg'

const links = [
    "Collections",
    "Men",
    "Women",
    "About",
    "Contact"
]

function Navigation({
    isOpen,
    onClose,
    onAfterClose
}) {

    const { dialogRef, closeButtonRef } = useNativeDialog(isOpen)

    function handleDialogClose() {

        onClose()
        onAfterClose()
    }

    return (
        <>

            {/* Mobile & Tablet Navigation */}

            <dialog
                ref={dialogRef}
                className="navigation-dialog"
                id="mobile-navigation"
                aria-label="Mobile navigation"
                onClose={handleDialogClose}
            >

                <nav
                    className="navigation"
                    aria-label="Main navigation"
                >

                    <button
                        ref={closeButtonRef}
                        type="button"
                        className="menu-close"
                        aria-label="Close navigation"
                        onClick={onClose}
                    >
                        <img src={closeIcon} alt="" />
                    </button>

                    <ul className="navigation-list">

                        {links.map(link => (
                            <li key={link}>
                                {link}
                            </li>
                        ))}

                    </ul>

                </nav>

            </dialog>

            {/* Desktop Navigation */}

            <nav
                className="desktop-navigation"
                aria-label="Main navigation"
            >

                <ul className="desktop-navigation-list">

                    {links.map(link => (
                        <li key={link}>
                            {link}
                        </li>
                    ))}

                </ul>

            </nav>

        </>
    )
}

export default Navigation

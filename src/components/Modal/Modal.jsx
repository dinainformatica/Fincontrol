import { useEffect, useId, useRef } from "react"
import { X } from "lucide-react"

import './Modal.css'

function Modal({
    isOpen,
    onClose,
    title,
    children,
    size = 'md',
    busy = false
}) {

    const dialogRef = useRef(null)
    const titleId = useId()

    useEffect(() => {
        const dialog = dialogRef.current;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        }

        if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    function handleCancel(event) {
        event.preventDefault();

        if (!busy) {
            onClose()
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className={`modal modal--${size}`}
            aria-labelledby={titleId}
            onCancel={handleCancel}
            onClick={(event) => {
                if (
                    event.target === event.currentTarget && !busy
                ) {
                    onClose();
                }
            }}
        >

            <div className="modal-container">
                <div className="modal-header">
                    <h2 id={titleId}>
                        {title}
                    </h2>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        disabled={busy}
                        aria-label="Fechar janela"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="modal-body">
                    {children}
                </div>
            </div>

        </dialog>
    )
}

export default Modal
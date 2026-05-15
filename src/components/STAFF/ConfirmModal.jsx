import "./ConfirmModal.scss";

export default function ConfirmModal({
    open,
    onClose,
    onConfirm,
    title = "Xác nhận",
    message = "Bạn có chắc muốn thực hiện hành động này?",
    confirmText = "Xác nhận",
    cancelText = "Hủy",
    type = "danger",
    children,
    loading = false,
}) {

    // ================= HIDE =================
    if (!open) {
        return null;
    }

    return (

        <div className="confirm-modal-overlay">

            <div className="confirm-modal">

                {/* TITLE */}
                <h3 className="confirm-modal__title">

                    {title}

                </h3>

                {/* MESSAGE */}
                <p className="confirm-modal__message">

                    {message}

                </p>

                {/* CONTENT */}
                {children && (

                    <div className="confirm-modal__content">

                        {children}

                    </div>
                )}

                {/* ACTIONS */}
                <div className="confirm-modal__actions">

                    <button
                        className="confirm-modal__btn cancel"
                        onClick={onClose}
                        disabled={loading}
                    >

                        {cancelText}

                    </button>

                    <button
                        className={`
                            confirm-modal__btn
                            ${type}
                        `}
                        onClick={onConfirm}
                        disabled={loading}
                    >

                        {loading
                            ? "Đang xử lý..."
                            : confirmText}

                    </button>

                </div>

            </div>

        </div>
    );
}
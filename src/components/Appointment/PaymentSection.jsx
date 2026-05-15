import "./PaymentSection.scss";

function PaymentSection({
    service,
    onPayment,
    loading = false,
}) {

    // ================= FORMAT PRICE =================
    const formatPrice = (price) => {

        if (!price) return "Liên hệ";

        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    const servicePrice = service?.price || 0;

    return (

        <div className="payment-section">

            {/* HEADER */}
            <div className="payment-section__header">

                <h2 className="payment-section__title">
                    Thanh toán dịch vụ
                </h2>

                <p className="payment-section__subtitle">
                    Xác nhận thông tin và tiến hành thanh toán
                </p>

            </div>

            {/* CARD */}
            <div className="payment-card">

                {/* SERVICE */}
                <div className="payment-card__service">

                    {/* IMAGE */}
                    <div className="payment-card__image-wrapper">

                        <img
                            src={
                                service?.imageUrl ||
                                "https://placehold.co/300x200?text=Service"
                            }
                            alt={service?.name}
                            className="payment-card__image"
                        />

                    </div>

                    {/* INFO */}
                    <div className="payment-card__info">

                        <div className="payment-card__category">
                            {service?.categoryName || "Dịch vụ"}
                        </div>

                        <h3 className="payment-card__name">
                            {service?.name}
                        </h3>

                        <div className="payment-card__duration">
                            {service?.duration || 0} phút
                        </div>

                    </div>

                </div>

                {/* SUMMARY */}
                <div className="payment-card__summary">

                    <div className="payment-card__row">

                        <span>Dịch vụ</span>

                        <span>
                            {formatPrice(servicePrice)}
                        </span>

                    </div>

                    <div className="payment-card__row">

                        <span>Phí đặt lịch</span>

                        <span>Miễn phí</span>

                    </div>

                    <div className="payment-card__divider" />

                    <div className="payment-card__row total">

                        <span>Tổng thanh toán</span>

                        <span>
                            {formatPrice(servicePrice)}
                        </span>

                    </div>

                </div>

                {/* PAYMENT METHODS */}
                <div className="payment-methods">

                    <div className="payment-methods__title">
                        Phương thức thanh toán
                    </div>

                    {/* VNPAY */}
                    <div className="payment-method active">

                        <div className="payment-method__left">

                            <div className="payment-method__icon">
                                ₫
                            </div>

                            <div>

                                <div className="payment-method__name">
                                    VNPAY
                                </div>

                                <div className="payment-method__desc">
                                    Thanh toán online nhanh chóng
                                </div>

                            </div>

                        </div>

                        <div className="payment-method__check">
                            ✓
                        </div>

                    </div>

                </div>

                {/* BUTTON */}
                <button
                    className="payment-card__button"
                    onClick={onPayment}
                    disabled={loading}
                >

                    {loading
                        ? "Đang xử lý..."
                        : "Thanh toán ngay"}

                </button>

            </div>

        </div>
    );
}

export default PaymentSection;
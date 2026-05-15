import "./AppointmentSummary.scss";

function AppointmentSummary({
    service,
}) {

    if (!service) return null;

    // ================= FORMAT PRICE =================
    const formatPrice = (price) => {

        if (!price) return "Liên hệ";

        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    return (

        <div className="appointment-summary">

            {/* TITLE */}
            <div className="appointment-summary__header">

                <h1 className="appointment-summary__title">
                    Xác nhận đặt lịch
                </h1>

                <p className="appointment-summary__subtitle">
                    Kiểm tra thông tin dịch vụ trước khi đặt lịch
                </p>

            </div>

            {/* CARD */}
            <div className="appointment-service">

                {/* IMAGE */}
                <div className="appointment-service__image-wrapper">

                    <img
                        src={
                            service.imageUrl ||
                            "https://placehold.co/600x400?text=Service"
                        }
                        alt={service.name}
                        className="appointment-service__image"
                    />

                </div>

                {/* CONTENT */}
                <div className="appointment-service__content">

                    {/* CATEGORY */}
                    <div className="appointment-service__category">
                        {service.categoryName || "Dịch vụ"}
                    </div>

                    {/* NAME */}
                    <h2 className="appointment-service__name">
                        {service.name}
                    </h2>

                    {/* DESCRIPTION */}
                    <p className="appointment-service__description">
                        {service.description ||
                            "Trải nghiệm dịch vụ chăm sóc cao cấp với không gian sang trọng và đội ngũ chuyên nghiệp."}
                    </p>

                    {/* INFO */}
                    <div className="appointment-service__meta">

                        {/* PRICE */}
                        <div className="appointment-service__meta-item">

                            <span className="appointment-service__meta-label">
                                Giá dịch vụ
                            </span>

                            <span className="appointment-service__meta-value price">
                                {formatPrice(service.price)}
                            </span>

                        </div>

                        {/* DURATION */}
                        <div className="appointment-service__meta-item">

                            <span className="appointment-service__meta-label">
                                Thời lượng
                            </span>

                            <span className="appointment-service__meta-value">
                                {service.duration || 0} phút
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AppointmentSummary;
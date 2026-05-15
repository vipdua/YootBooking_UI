import { useNavigate } from "react-router-dom";

import "./ServiceCard.scss";

function ServiceCard({
    service,
    onBook,
}) {

    const navigate = useNavigate();

    // ================= FORMAT PRICE =================
    const formatPrice = (price) => {

        if (!price) return "Liên hệ";

        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    // ================= NAVIGATE DETAIL =================
    const handleNavigateDetail = () => {

        navigate(`/services/${service.id}`);
    };

    return (

        <div
            className="service-card"
            onClick={handleNavigateDetail}
        >

            {/* IMAGE */}
            <div className="service-card__image-wrapper">

                <img
                    src={
                        service.imageUrl ||
                        "https://placehold.co/600x400?text=Service"
                    }
                    alt={service.name}
                    className="service-card__image"
                />

            </div>

            {/* CONTENT */}
            <div className="service-card__content">

                {/* CATEGORY */}
                <div className="service-card__category">
                    {service.categoryName || "Dịch vụ"}
                </div>

                {/* TITLE */}
                <h3 className="service-card__title">
                    {service.name}
                </h3>

                {/* DESCRIPTION */}
                <p className="service-card__description">
                    {service.description || "Không có mô tả"}
                </p>

                {/* INFO */}
                <div className="service-card__info">

                    {/* PRICE */}
                    <div className="service-card__price">
                        {formatPrice(service.price)}
                    </div>

                    {/* DURATION */}
                    {service.duration && (
                        <div className="service-card__duration">
                            {service.duration} phút
                        </div>
                    )}

                </div>

                {/* BUTTON */}
                <button
                    className="service-card__button"
                    onClick={(e) => {

                        e.stopPropagation();

                        navigate(`/services/${service.id}`);
                    }}
                >
                    Xem chi tiết
                </button>

            </div>

        </div>

    );
}

export default ServiceCard;
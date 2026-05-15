import { useNavigate } from "react-router-dom";

import "./RelatedServices.scss";

function RelatedServices({
    services = [],
    currentServiceId,
}) {

    const navigate = useNavigate();

    // remove current service
    const filteredServices = services.filter(
        (item) => item.id !== currentServiceId
    );

    // lấy tối đa 3 service
    const relatedServices = filteredServices.slice(0, 3);

    const formatPrice = (price) => {

        if (!price) return "Liên hệ";

        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    if (!relatedServices.length) {
        return null;
    }

    return (

        <section className="related-services">

            {/* HEADER */}
            <div className="related-services__header">

                <h2 className="related-services__title">
                    Dịch vụ liên quan
                </h2>

                <p className="related-services__subtitle">
                    Khám phá thêm các dịch vụ chăm sóc cao cấp khác
                </p>

            </div>

            {/* LIST */}
            <div className="related-services__list">

                {relatedServices.map((service) => (

                    <div
                        key={service.id}
                        className="related-service-card"
                        onClick={() =>
                            navigate(`/services/${service.id}`)
                        }
                    >

                        {/* IMAGE */}
                        <div className="related-service-card__image-wrapper">

                            <img
                                src={
                                    service.imageUrl ||
                                    "https://placehold.co/600x400?text=Service"
                                }
                                alt={service.name}
                                className="related-service-card__image"
                            />

                        </div>

                        {/* CONTENT */}
                        <div className="related-service-card__content">

                            {/* CATEGORY */}
                            <div className="related-service-card__category">
                                {service.categoryName || "Dịch vụ"}
                            </div>

                            {/* TITLE */}
                            <h3 className="related-service-card__title">
                                {service.name}
                            </h3>

                            {/* DESCRIPTION */}
                            <p className="related-service-card__description">
                                {service.description || "Không có mô tả"}
                            </p>

                            {/* FOOTER */}
                            <div className="related-service-card__footer">

                                {/* PRICE */}
                                <div className="related-service-card__price">
                                    {formatPrice(service.price)}
                                </div>

                                {/* DURATION */}
                                {service.duration && (
                                    <div className="related-service-card__duration">
                                        {service.duration} phút
                                    </div>
                                )}

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default RelatedServices;
import "./ServiceInfo.scss";

function ServiceInfo({
    service,
    onBook,
}) {

    const formatPrice = (price) => {

        if (!price) return "Liên hệ";

        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    return (

        <section className="service-info">

            <div className="service-info__container">

                {/* LEFT */}
                <div className="service-info__content">

                    {/* CATEGORY */}
                    <div className="service-info__category">
                        {service?.categoryName || "Dịch vụ cao cấp"}
                    </div>

                    {/* TITLE */}
                    <h2 className="service-info__title">
                        {service?.name}
                    </h2>

                    {/* DESCRIPTION */}
                    <div className="service-info__description">

                        {service?.description
                            ? service.description
                            : `Trải nghiệm dịch vụ chăm sóc cao cấp
                                với đội ngũ chuyên nghiệp, không gian
                                sang trọng và quy trình chuẩn chất lượng.`
                        }

                    </div>

                </div>

                {/* RIGHT */}
                <div className="service-info__sidebar">

                    {/* CARD */}
                    <div className="service-info__card">

                        {/* PRICE */}
                        <div className="service-info__price">

                            {formatPrice(service?.price)}

                        </div>

                        {/* DURATION */}
                        <div className="service-info__meta">

                            <div className="service-info__meta-item">

                                <span className="service-info__meta-label">
                                    Thời gian
                                </span>

                                <span className="service-info__meta-value">
                                    {service?.duration || 0} phút
                                </span>

                            </div>

                            <div className="service-info__meta-item">

                                <span className="service-info__meta-label">
                                    Danh mục
                                </span>

                                <span className="service-info__meta-value">
                                    {service?.categoryName || "Dịch vụ"}
                                </span>

                            </div>

                            <div className="service-info__meta-item">

                                <span className="service-info__meta-label">
                                    Trạng thái
                                </span>

                                <span className="service-info__status active">
                                    Đang hoạt động
                                </span>

                            </div>

                        </div>

                        {/* BUTTON */}
                        <button
                            className="service-info__button"
                            onClick={() => onBook?.(service)}
                        >
                            Đặt lịch ngay
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default ServiceInfo;
import "./ServiceHero.scss";

function ServiceHero({
    service,
}) {

    return (

        <section className="service-hero">

            {/* BACKGROUND IMAGE */}
            <div className="service-hero__image-wrapper">

                <img
                    src={
                        service?.imageUrl ||
                        "https://placehold.co/1600x900?text=Service"
                    }
                    alt={service?.name}
                    className="service-hero__image"
                />

                {/* OVERLAY */}
                <div className="service-hero__overlay" />

            </div>

            {/* CONTENT */}
            <div className="service-hero__content">

                {/* CATEGORY */}
                <div className="service-hero__category">
                    {service?.categoryName || "Dịch vụ cao cấp"}
                </div>

                {/* TITLE */}
                <h1 className="service-hero__title">
                    {service?.name}
                </h1>

                {/* DESCRIPTION */}
                {service?.description && (
                    <p className="service-hero__description">
                        {service.description}
                    </p>
                )}

                {/* INFO */}
                <div className="service-hero__info">

                    {/* PRICE */}
                    <div className="service-hero__price">

                        {new Intl.NumberFormat("vi-VN", {
                            style: "currency",
                            currency: "VND",
                        }).format(service?.price || 0)}

                    </div>

                    {/* DURATION */}
                    {service?.duration && (
                        <div className="service-hero__duration">
                            {service.duration} phút
                        </div>
                    )}

                </div>

            </div>

        </section>
    );
}

export default ServiceHero;
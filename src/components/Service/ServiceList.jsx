import ServiceCard from "./ServiceCard";

import "./ServiceList.scss";

function ServiceList({
    services = [],
    loading = false,
    onBook,
}) {

    // ================= LOADING =================
    if (loading) {

        return (
            <div className="service-loading">
                Đang tải dịch vụ...
            </div>
        );
    }

    // ================= EMPTY =================
    if (!services.length) {

        return (
            <div className="service-empty">
                Không có dịch vụ nào
            </div>
        );
    }

    // ================= RENDER =================
    return (

        <div className="service-list">

            {services.map((service) => (

                <ServiceCard
                    key={service.id}
                    service={service}
                    onBook={onBook}
                />

            ))}

        </div>
    );
}

export default ServiceList;
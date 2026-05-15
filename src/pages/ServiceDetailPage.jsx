import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import ServiceHero from "@/components/ServiceDetail/ServiceHero";
import ServiceInfo from "@/components/ServiceDetail/ServiceInfo";
import RelatedServices from "@/components/ServiceDetail/RelatedServices";
import { bookingService } from "@/services/bookingService";

function ServiceDetailPage() {

    // ================= ROUTER =================
    const { id } = useParams();

    const navigate = useNavigate();

    // ================= STATES =================
    const [service, setService] = useState(null);

    const [relatedServices, setRelatedServices] = useState([]);

    const [loading, setLoading] = useState(false);

    // ================= FETCH =================
    useEffect(() => {

        if (id) {

            fetchServiceDetail();
        }

    }, [id]);

    // ================= FETCH DETAIL =================
    const fetchServiceDetail = async () => {

        try {

            setLoading(true);

            // ================= DETAIL =================
            const detailRes =
                await bookingService.getServiceById(id);

            const serviceData = detailRes.data.data;

            setService(serviceData);

            // ================= RELATED =================
            const relatedRes =
                await bookingService.getServices({
                    page: 1,
                    size: 6,
                });

            setRelatedServices(
                relatedRes.data.data || []
            );

        } catch (error) {

            console.error(
                "Lỗi lấy service detail:",
                error
            );

        } finally {

            setLoading(false);
        }
    };

    // ================= BOOK =================
    const handleBook = () => {

        navigate("/appointment", {
            state: {
                service,
            },
        });
    };

    // ================= LOADING =================
    if (loading) {

        return (

            <div className="
                min-h-screen
                flex
                items-center
                justify-center
                text-xl
            ">
                Đang tải dịch vụ...
            </div>
        );
    }

    // ================= NOT FOUND =================
    if (!service) {

        return (

            <div className="
                min-h-screen
                flex
                items-center
                justify-center
                text-xl
            ">
                Không tìm thấy dịch vụ
            </div>
        );
    }

    // ================= RENDER =================
    return (

        <div className="service-detail-page">

            {/* HERO */}
            <ServiceHero
                service={service}
            />

            {/* INFO */}
            <ServiceInfo
                service={service}
                onBook={handleBook}
            />

            {/* RELATED */}
            <RelatedServices
                services={relatedServices}
                currentServiceId={service.id}
            />
        </div>

    );
}

export default ServiceDetailPage;
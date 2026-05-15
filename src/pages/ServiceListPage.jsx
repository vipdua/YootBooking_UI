import { useEffect, useState } from "react";

import ServiceFilter from "@/components/Service/ServiceFilter";
import ServiceList from "@/components/Service/ServiceList";
import { bookingService } from "@/services/bookingService";

function ServiceListPage() {

    // ================= STATES =================
    const [services, setServices] = useState([]);

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(false);

    const [pagination, setPagination] = useState(null);

    // ================= FILTERS =================
    const [filters, setFilters] = useState({
        keyword: "",
        categoryId: "",
        minPrice: "",
        maxPrice: "",
        sort: "",
        page: 1,
        size: 9,
    });

    // ================= INIT =================
    useEffect(() => {

        fetchCategories();

    }, []);

    // ================= FETCH SERVICES =================
    useEffect(() => {

        const timeout = setTimeout(() => {

            fetchServices();

        }, 400);

        return () => clearTimeout(timeout);

    }, [filters]);

    // ================= FETCH SERVICES =================
    const fetchServices = async () => {

        try {

            setLoading(true);

            // remove empty values
            const cleanParams = Object.fromEntries(
                Object.entries(filters).filter(
                    ([_, value]) =>
                        value !== "" &&
                        value !== null &&
                        value !== undefined
                )
            );

            const res = await bookingService.getServices(cleanParams);

            setServices(res.data.data || []);

            setPagination(res.data.pagination);

        } catch (error) {

            console.error(
                "Lỗi lấy danh sách services:",
                error
            );

        } finally {

            setLoading(false);
        }
    };

    // ================= FETCH CATEGORIES =================
    const fetchCategories = async () => {

        try {

            const res = await bookingService.getCategories({
                page: 1,
                size: 100,
            });

            setCategories(res.data.data || []);

        } catch (error) {

            console.error(
                "Lỗi lấy categories:",
                error
            );
        }
    };

    // ================= BOOK =================
    const handleBook = (service) => {

        console.log("Đặt lịch:", service);

        // TODO:
        // navigate("/booking")
        // hoặc mở modal booking
    };

    // ================= PAGINATION =================
    const changePage = (page) => {

        setFilters((prev) => ({
            ...prev,
            page,
        }));
    };

    return (

        <div className="max-w-[1400px] mx-auto px-4 py-10">

            {/* TITLE */}
            <div className="mb-10">

                <h1 className="text-4xl font-bold text-black mb-3">
                    Dịch vụ nổi bật
                </h1>

                <p className="text-gray-500 text-lg">
                    Trải nghiệm các dịch vụ chăm sóc cao cấp
                </p>

            </div>

            {/* FILTER */}
            <ServiceFilter
                filters={filters}
                setFilters={setFilters}
                categories={categories}
            />

            {/* LIST */}
            <ServiceList
                services={services}
                loading={loading}
                onBook={handleBook}
            />

            {/* PAGINATION */}
            {pagination && pagination.last > 1 && (

                <div className="flex items-center justify-center gap-3 mt-12 flex-wrap">

                    {/* PREV */}
                    <button
                        disabled={pagination.page <= 1}
                        onClick={() =>
                            changePage(pagination.page - 1)
                        }
                        className="
                            px-4 py-2
                            rounded-xl
                            border border-gray-300
                            disabled:opacity-50
                            hover:bg-black
                            hover:text-white
                            transition
                        "
                    >
                        Prev
                    </button>

                    {/* PAGE NUMBERS */}
                    {Array.from(
                        { length: pagination.last },
                        (_, index) => (

                            <button
                                key={index}
                                onClick={() =>
                                    changePage(index + 1)
                                }
                                className={`
                                    px-4 py-2
                                    rounded-xl
                                    border
                                    transition
                                    ${pagination.page === index + 1
                                        ? "bg-black text-white border-black"
                                        : "border-gray-300 hover:bg-black hover:text-white"}
                                `}
                            >
                                {index + 1}
                            </button>

                        )
                    )}

                    {/* NEXT */}
                    <button
                        disabled={
                            pagination.page >= pagination.last
                        }
                        onClick={() =>
                            changePage(pagination.page + 1)
                        }
                        className="
                            px-4 py-2
                            rounded-xl
                            border border-gray-300
                            disabled:opacity-50
                            hover:bg-black
                            hover:text-white
                            transition
                        "
                    >
                        Next
                    </button>

                </div>

            )}
        </div>

    );
}

export default ServiceListPage;
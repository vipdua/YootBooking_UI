import { useEffect, useMemo, useState } from "react";
import AppointmentTabs from "@/components/STAFF/AppointmentTabs";
import AppointmentTable from "@/components/STAFF/AppointmentTable";
import RenderPagination from "@/components/Commons/RenderPagination/RenderPagination";
import { appointmentService } from "@/services/appointmentService";
import "@/components/Authenticator/AppointmentManagementPage.scss";

export default function AppointmentManagementPage() {
    // ================= FILTER =================
    const [active, setActive] =
        useState("ALL");

    // ================= DATA =================
    const [appointments, setAppointments] =
        useState([]);

    // ================= LOADING =================
    const [loading, setLoading] =
        useState(false);

    // ================= ERROR =================
    const [error, setError] =
        useState("");

    // ================= PAGINATION =================
    const [pagination, setPagination] =
        useState({
            page: 1,
            last: 1,
            limit: 10,
            total: 0,
        });

    // ================= FETCH =================
    const fetchAppointments = async (
        page = 1
    ) => {

        try {

            setLoading(true);

            setError("");

            const res =
                await appointmentService.getAll({
                    page,
                    size: pagination.limit,
                    sortBy: "startTime", sortDir: "desc",
                });

            const data =
                res.data?.data || [];

            const paginationData =
                res.data?.pagination || {};

            setAppointments(data);

            setPagination(paginationData);

        } catch (err) {

            console.error(err);

            setError(
                "Lỗi khi tải danh sách lịch hẹn"
            );

        } finally {

            setLoading(false);
        }
    };

    // ================= FIRST LOAD =================
    useEffect(() => {

        fetchAppointments(1);

    }, []);

    // ================= PAGINATION =================
    const handlePageChange = (
        newPage
    ) => {

        fetchAppointments(newPage);
    };

    // ================= FILTERED =================
    const filteredAppointments =
        useMemo(() => {

            if (active === "ALL") {
                return appointments;
            }

            return appointments.filter(
                (appointment) =>
                    appointment.status === active
            );

        }, [appointments, active]);

    return (

        <div className="appointment-management-page">

            <div className="appointment-management-page__container">

                {/* HEADER */}
                <div className="appointment-management-page__header">

                    <h2>
                        Quản lý lịch hẹn
                    </h2>

                    <p>
                        Theo dõi và xử lý lịch hẹn khách hàng
                    </p>

                </div>

                {/* TABS */}
                <AppointmentTabs
                    active={active}
                    setActive={setActive}
                />

                {/* LOADING */}
                {loading && (

                    <div className="appointment-management-page__loading">

                        Đang tải dữ liệu...

                    </div>
                )}

                {/* ERROR */}
                {error && (

                    <div className="appointment-management-page__error">

                        {error}

                    </div>
                )}

                {/* TABLE */}
                {!loading && !error && (

                    <>
                        <AppointmentTable
                            appointments={
                                filteredAppointments
                            }
                            onReload={() =>
                                fetchAppointments(
                                    pagination.page
                                )
                            }
                        />

                        <RenderPagination
                            data={pagination}
                            onPageChange={
                                handlePageChange
                            }
                        />
                    </>
                )}

            </div>

        </div>
    );
}
import "./MyAppointment.scss";

import { useEffect, useState, } from "react";

import { useNavigate, } from "react-router-dom";

import { appointmentService, } from "@/services/appointmentService";

import RenderPagination from "@/components/Commons/RenderPagination/RenderPagination";

export default function MyAppointment() {

    // ================= STATES =================
    const [appointments, setAppointments] =
        useState([]);

    const [pagination, setPagination] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [page, setPage] =
        useState(1);

    const navigate =
        useNavigate();

    // ================= FETCH =================
    useEffect(() => {

        fetchAppointments(page);

    }, [page]);

    const fetchAppointments = async (
        page
    ) => {

        try {

            setLoading(true);

            const res =
                await appointmentService
                    .getMyHistory({
                        page,
                        size: 5,
                        sortBy: "createdAt",
                        sortDir: "desc",
                    });

            console.log(
                "MY APPOINTMENTS:",
                res.data
            );

            setAppointments(
                res.data?.data || []
            );

            setPagination(
                res.data?.pagination || null
            );

        } catch (err) {

            console.error(
                "Lỗi lấy lịch hẹn:",
                err
            );

        } finally {

            setLoading(false);
        }
    };

    // ================= STATUS =================
    const formatStatus = (
        status
    ) => {

        switch (status) {

            case "PENDING":
                return "Chờ xác nhận";

            case "CONFIRMED":
                return "Đã xác nhận";

            case "PAID":
                return "Đã thanh toán";

            case "COMPLETED":
                return "Hoàn thành";

            case "CANCELLED":
                return "Đã huỷ";

            default:
                return status;
        }
    };

    // ================= PAGE =================
    const handlePageChange = (
        newPage
    ) => {

        setPage(newPage);
    };

    // ================= EMPTY =================
    if (loading) {

        return (
            <p>
                Đang tải...
            </p>
        );
    }

    if (!appointments.length) {

        return (
            <p>
                Bạn chưa có lịch hẹn nào
            </p>
        );
    }

    return (

        <div className="my-appointment">

            {/* TITLE */}
            <h2 className="my-appointment__title">

                Lịch hẹn của tôi

            </h2>

            {/* LIST */}
            <div className="my-appointment__list">

                {appointments.map(
                    (appointment) => {

                        return (

                            <div
                                key={appointment.id}
                                className="my-appointment__card"
                            >

                                {/* SERVICE IMAGE */}
                                <img
                                    src={
                                        appointment
                                            ?.serviceImage ||
                                        "https://via.placeholder.com/100x70"
                                    }
                                    alt={
                                        appointment
                                            ?.serviceName ||
                                        "service"
                                    }
                                />

                                {/* INFO */}
                                <div className="info">

                                    <h3>
                                        {
                                            appointment?.serviceName ||
                                            "Dịch vụ"
                                        }
                                    </h3>

                                    <p>
                                        Nhân viên:
                                        {" "}
                                        {
                                            appointment?.staffName ||
                                            "N/A"
                                        }
                                    </p>

                                    <p>
                                        Ngày:
                                        {" "}
                                        {appointment?.appointmentDate
                                            ? new Date(
                                                appointment.appointmentDate
                                            ).toLocaleDateString(
                                                "vi-VN"
                                            )
                                            : "---"}
                                    </p>

                                    <p>
                                        Giờ:
                                        {" "}
                                        {
                                            appointment?.appointmentTime ||
                                            "---"
                                        }
                                    </p>

                                </div>

                                {/* STATUS */}
                                <div className="status-box">

                                    <span
                                        className={`
                                            status
                                            ${appointment.status?.toLowerCase()}
                                        `}
                                    >

                                        {formatStatus(
                                            appointment.status
                                        )}

                                    </span>

                                </div>

                            </div>
                        );
                    }
                )}

            </div>

            {/* PAGINATION */}
            <RenderPagination
                data={pagination}
                onPageChange={
                    handlePageChange
                }
            />

        </div>
    );
}
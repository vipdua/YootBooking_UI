import { useState } from "react";

import ConfirmModal from "./ConfirmModal";

import { appointmentService } from "@/services/appointmentService";

import "./AppointmentActions.scss";

export default function AppointmentActions({ appointment, onReload, }) {

    // ================= MODAL =================
    const [modal, setModal] =
        useState({
            open: false,
            type: null,
        });

    // ================= LOADING =================
    const [loading, setLoading] =
        useState(false);

    // ================= OPEN MODAL =================
    const openModal = (type) => {

        setModal({
            open: true,
            type,
        });
    };

    // ================= CLOSE MODAL =================
    const closeModal = () => {

        setModal({
            open: false,
            type: null,
        });
    };

    // ================= HANDLE ACTION =================
    const handleAction = async () => {

        try {

            setLoading(true);

            // ===== CONFIRM =====
            if (
                modal.type === "confirm"
            ) {

                await appointmentService.confirmAppointment(
                    appointment.id
                );
            }

            // ===== PAID =====
            if (
                modal.type === "paid"
            ) {

                await appointmentService.markPaid(
                    appointment.id
                );
            }

            // ===== COMPLETE =====
            if (
                modal.type === "complete"
            ) {

                await appointmentService.completeAppointment(
                    appointment.id
                );
            }

            // ===== CANCEL =====
            if (
                modal.type === "cancel"
            ) {

                await appointmentService.cancelAppointment(
                    appointment.id
                );
            }

            closeModal();

            onReload?.();

        } catch (error) {

            console.error(
                "Appointment action error:",
                error
            );

        } finally {

            setLoading(false);
        }
    };

    // ================= RENDER ACTIONS =================
    const renderActions = () => {

        return (

            <div className="appointment-actions">

                {/* MARK PAID */}
                {appointment.paymentStatus === "UNPAID" && (

                    <button
                        className="appointment-actions__btn paid"
                        onClick={() =>
                            openModal("paid")
                        }
                    >

                        Đã thanh toán

                    </button>
                )}

                {/* CONFIRM */}
                {appointment.status === "PENDING" && (

                    <button
                        className="appointment-actions__btn confirm"
                        onClick={() =>
                            openModal("confirm")
                        }
                    >

                        Xác nhận

                    </button>
                )}

                {/* COMPLETE */}
                {appointment.status === "CONFIRMED" && (

                    <button
                        className="appointment-actions__btn complete"
                        onClick={() =>
                            openModal("complete")
                        }
                    >

                        Hoàn thành

                    </button>
                )}

                {/* CANCEL */}
                {appointment.status !== "CANCELLED" &&
                    appointment.status !== "COMPLETED" && (

                        <button
                            className="appointment-actions__btn cancel"
                            onClick={() =>
                                openModal("cancel")
                            }
                        >

                            Hủy lịch

                        </button>
                    )}

            </div>
        );
    };

    // ================= MODAL CONTENT =================
    const getModalContent = () => {

        switch (modal.type) {

            case "paid":

                return {
                    title:
                        "Xác nhận thanh toán",

                    message:
                        "Bạn xác nhận khách đã thanh toán?",
                };

            case "confirm":

                return {
                    title:
                        "Xác nhận lịch hẹn",

                    message:
                        "Bạn có chắc muốn xác nhận lịch này?",
                };

            case "complete":

                return {
                    title:
                        "Hoàn thành lịch hẹn",

                    message:
                        "Bạn xác nhận đã hoàn thành dịch vụ?",
                };

            case "cancel":

                return {
                    title:
                        "Hủy lịch hẹn",

                    message:
                        "Bạn có chắc muốn hủy lịch này?",
                };

            default:

                return {};
        }
    };

    const {
        title,
        message,
    } = getModalContent();

    return (

        <>
            {renderActions()}

            <ConfirmModal
                open={modal.open}
                onClose={closeModal}
                onConfirm={handleAction}
                title={title}
                message={message}
                loading={loading}
            />
        </>
    );
}
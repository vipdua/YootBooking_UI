import axiosClient from "@/services/axiosClient";

export const appointmentService = {

    // ================= CREATE =================
    createAppointment(data) {

        return axiosClient.post(
            "/appointments",
            data
        );
    },

    // ================= PAYMENT =================
    createPayment(id) {

        return axiosClient.post(
            `/appointments/${id}/pay`
        );
    },

    // ================= USER HISTORY =================
    getMyHistory(params = {}) {

        return axiosClient.get(
            "/appointments/me/history",
            {
                params,
            }
        );
    },

    // ================= STAFF SCHEDULE =================
    getMySchedule(params = {}) {

        return axiosClient.get(
            "/appointments/staff/schedule",
            {
                params,
            }
        );
    },

    // ================= ADMIN GET ALL =================
    getAll(params = {}) {

        return axiosClient.get(
            "/appointments",
            {
                params,
            }
        );
    },

    // ================= CONFIRM =================
    confirmAppointment(id) {

        return axiosClient.put(
            `/appointments/${id}/confirm`
        );
    },

    // ================= MARK PAID =================
    markPaid(id) {

        return axiosClient.put(
            `/appointments/${id}/paid`
        );
    },

    // ================= COMPLETE =================
    completeAppointment(id) {

        return axiosClient.put(
            `/appointments/${id}/complete`
        );
    },

    // ================= CANCEL =================
    cancelAppointment(id) {

        return axiosClient.put(
            `/appointments/${id}/cancel`
        );
    },

    // ================= RESCHEDULE =================
    rescheduleAppointment(id, data) {

        return axiosClient.put(
            `/appointments/${id}/reschedule`,
            data
        );
    },
};
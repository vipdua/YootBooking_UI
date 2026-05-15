import publicRequest from "@/services/publicRequest";

import axiosClient from "@/services/axiosClient";

export const staffService = {

    // ================= GET ALL =================
    getStaffs(params = {}) {

        return publicRequest.get(
            "/staff",
            {
                params,
            }
        );
    },

    // ================= GET AVAILABLE =================
    getAvailableStaffs(params = {}) {

        return publicRequest.get(
            "/staff/available",
            {
                params,
            }
        );
    },

    // ================= GET BY ID =================
    getStaffById(id) {

        return publicRequest.get(
            `/staff/${id}`
        );
    },

    // ================= CREATE =================
    createStaff(data) {

        return axiosClient.post(
            "/staff",
            data,
            {
                headers: {
                    "Content-Type":
                        "multipart/form-data",
                },
            }
        );
    },

    // ================= UPDATE =================
    updateStaff(id, data) {

        return axiosClient.put(
            `/staff/${id}`,
            data,
            {
                headers: {
                    "Content-Type":
                        "multipart/form-data",
                },
            }
        );
    },

    // ================= DELETE =================
    deleteStaff(id) {

        return axiosClient.delete(
            `/staff/${id}`
        );
    },
};
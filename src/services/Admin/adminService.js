import axiosClient from "@/services/axiosClient";
import publicRequest from "@/services/publicRequest";

export const adminService = {

    // GET menus
    getBanners(position) {
        return publicRequest.get("/banners", {
            params: { position }
        });
    },

    // CREATE
    createBanners(data) {
        return axiosClient.post("/banners", data);
    },

    // MOVE
    moveBanners(data) {
        return axiosClient.patch("/banners/move", data);
    },

    // DELETE
    deleteBanners(data) {
        return axiosClient.delete("/banners", {
            data
        });
    },

    getMenus(params) {
        return publicRequest.get("/menus", {
            params
        });
    },

    createMenu(data) {
        return axiosClient.post("/menus", data);
    },

    deleteMenu(data) {
        return axiosClient.delete("/menus", {
            data
        });
    },

    moveMenu(data) {
        return axiosClient.patch("/menus/move", data);
    },

    cars: {
        getAll(params) {
            return publicRequest.get("/cars", { params });
        },
        search(q, params) {
            return publicRequest.get("/cars/search", { params: { q, ...params } });
        },
        getById(id) {
            return publicRequest.get(`/cars/${id}`);
        },
        getBySlug(slug) {
            return publicRequest.get(`/cars/slug/${slug}`);
        },
        create(data) {
            return axiosClient.post("/cars", data, { headers: { "Content-Type": "multipart/form-data" } });
        },
        update(id, data) {
            return axiosClient.put(`/cars/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } });
        },
        delete(id) {
            return axiosClient.delete(`/cars/${id}`);
        },
        colors: {
            add(carId, data) {
                return axiosClient.post(`/cars/${carId}/colors`, data, { headers: { "Content-Type": "multipart/form-data" } });
            },
            remove(carId, colorId) {
                return axiosClient.delete(`/cars/${carId}/colors/${colorId}`);
            }
        },
        moveImage(carId, oldIndex, newIndex) {
            return axiosClient.patch(`/cars/${carId}/images/move`, null, { params: { oldIndex, newIndex } });
        },

        specifications: {
            get(carId) {
                return publicRequest.get(`/cars/${carId}/specifications`);
            },
            upsert(carId, data) {
                return axiosClient.put(`/cars/${carId}/specifications`, data);
            },
            delete(carId) {
                return axiosClient.delete(`/cars/${carId}/specifications`);
            }
        }
    },

    brandes: {
        getAll(params) {
            return publicRequest.get("/brandes", { params });
        },
        getById(id) {
            return publicRequest.get(`/brandes/${id}`);
        },
        create(data) {
            return axiosClient.post("/brandes", data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        },
        update(id, data) {
            return axiosClient.put(`/brandes/${id}`, data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        },
        delete(id) {
            return axiosClient.delete(`/brandes/${id}`);
        }
    },

    carSeries: {
        getAll(params) {
            return publicRequest.get("/car-series", { params });
        },
        filter(status, highlight, params) {
            return publicRequest.get("/car-series/filter", { params: { status, highlight, ...params } });
        },
        getById(id) {
            return publicRequest.get(`/car-series/${id}`);
        },
        create(data) {
            return axiosClient.post("/car-series", data, { headers: { "Content-Type": "multipart/form-data" } });
        },
        update(id, data) {
            return axiosClient.put(`/car-series/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } });
        },
        move(data) {
            return axiosClient.patch("/car-series/move", data);
        },
        delete(id) {
            return axiosClient.delete(`/car-series/${id}`);
        }
    },

    categories: {
        getAll(params) {
            return publicRequest.get("/categories", { params });
        },
        getById(id) {
            return publicRequest.get(`/categories/${id}`);
        },
        create(data) {
            return axiosClient.post("/categories", data);
        },
        update(id, data) {
            return axiosClient.put(`/categories/${id}`, data);
        },
        delete(id) {
            return axiosClient.delete(`/categories/${id}`);
        }
    },

    staffs: {
        // ================= GET ALL =================
        getAll(params) {
            return axiosClient.get("/staff", { params });
        },

        // ================= GET AVAILABLE =================
        getAvailable(params) {
            return publicRequest.get("/staff/available", { params });
        },

        // ================= GET BY ID =================
        getById(id) {
            return axiosClient.get(`/staff/${id}`);
        },

        // ================= CREATE =================
        create(data) {
            // data ở đây đã là FormData từ form gửi lên
            return axiosClient.post("/staff", data, {
                headers: { "Content-Type": "multipart/form-data" },
            });
        },

        // ================= UPDATE =================
        update(id, data) {
            // data ở đây đã là FormData từ form gửi lên
            return axiosClient.put(`/staff/${id}`, data, {
                headers: { "Content-Type": "multipart/form-data" },
            });
        },

        // ================= DELETE =================
        delete(id) {
            return axiosClient.delete(`/staff/${id}`);
        },
    },

    services: {
        // ================= GET ALL =================
        getAll(params) {
            return axiosClient.get("/services", { params });
        },

        // ================= GET BY ID =================
        getById(id) {
            return axiosClient.get(`/services/${id}`);
        },

        // ================= CREATE =================
        create(data) {
            // data truyền vào đây đã là FormData từ form gửi lên
            return axiosClient.post("/services", data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        },

        // ================= UPDATE =================
        update(id, data) {
            // data truyền vào đây đã là FormData từ form gửi lên
            return axiosClient.put(`/services/${id}`, data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        },

        // ================= DELETE =================
        delete(id) {
            return axiosClient.delete(`/services/${id}`);
        },
    },

    schedules: {
        // ================= GET ALL =================
        getAll(params) {
            return axiosClient.get("/schedules", { params });
        },

        // ================= CREATE =================
        create(data) {
            return axiosClient.post("/schedules", data);
        },

        // ================= UPDATE =================
        update(id, data) {
            return axiosClient.put(`/schedules/${id}`, data);
        },

        // ================= DELETE =================
        delete(id) {
            return axiosClient.delete(`/schedules/${id}`);
        },
    },

    colors: {
        getAll(params) {
            return publicRequest.get("/colors", { params });
        },
        getById(id) {
            return publicRequest.get(`/colors/${id}`);
        },
        getBySlug(slug) {
            return publicRequest.get(`/colors/slug/${slug}`);
        },
        create(data) {
            return axiosClient.post("/colors", data, { headers: { "Content-Type": "multipart/form-data" } });
        },
        update(id, data) {
            return axiosClient.put(`/colors/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } });
        },
        delete(id) {
            return axiosClient.delete(`/colors/${id}`);
        }
    },

    branches: {
        // PUBLIC: lấy danh sách active
        getAll(params) {
            return publicRequest.get("/branches", { params });
        },

        // ADMIN: lấy tất cả (kể cả inactive)
        getAllForAdmin(params) {
            return axiosClient.get("/branches/admin", { params });
        },

        // GET BY ID
        getById(id) {
            return publicRequest.get(`/branches/${id}`);
        },

        // CREATE
        create(data) {
            return axiosClient.post("/branches", data);
        },

        // UPDATE
        update(id, data) {
            return axiosClient.put(`/branches/${id}`, data);
        },

        // DELETE
        delete(id) {
            return axiosClient.delete(`/branches/${id}`);
        },

        // TOGGLE ACTIVE
        toggleActive(id) {
            return axiosClient.patch(`/branches/${id}/toggle`);
        }
    },

    users: {
        // Lấy danh sách user (filter + paging)
        getAll(params) {
            return axiosClient.get("/users", { params });
        },

        // Cập nhật role
        updateRole(id, data) {
            return axiosClient.put(`/users/${id}/role`, data);
        },

        // Khóa user
        banUser(id) {
            return axiosClient.put(`/users/${id}/ban`);
        },

        // Mở khóa user
        unbanUser(id) {
            return axiosClient.put(`/users/${id}/unban`);
        },

        // Xóa user
        delete(userId) {
            return axiosClient.delete(`/users/${userId}`);
        }
    },

    blockedSlots: {
        // ================= GET ALL =================
        // Nhận vào page, size từ PagingRequestDTO
        getAll(params) {
            return axiosClient.get("/blocked-slots", { params });
        },

        // ================= CREATE =================
        // Backend dùng @RequestBody -> Gửi Object JSON bình thường
        create(data) {
            return axiosClient.post("/blocked-slots", data);
        },

        // ================= DELETE =================
        delete(id) {
            return axiosClient.delete(`/blocked-slots/${id}`);
        },
    },
};
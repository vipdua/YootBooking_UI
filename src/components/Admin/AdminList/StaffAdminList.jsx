import { useEffect, useState, useMemo, useCallback } from "react";

import { adminService } from "@/services/Admin/adminService";

import DataTable from "@/components/Admin/DataTable/DataTable";
import ActionCard from "@/components/Admin/ActionCard/ActionCard";

import Modal from "@/components/Admin/Modal/Modal";
import ConfirmModal from "@/components/Admin/Modal/ConfirmModal";

import StaffForm from "@/components/Admin/AdminForms/StaffForm";

import RenderPagination from "@/components/Commons/RenderPagination/RenderPagination";

export default function StaffAdminList() {

    const [rows, setRows] = useState([]);

    const [paging, setPaging] = useState({
        page: 1,
        last: 1,
    });

    const [services, setServices] = useState([]);

    const [open, setOpen] = useState(false);

    const [editing, setEditing] = useState(null);

    const [saving, setSaving] = useState(false);

    const [viewMode, setViewMode] = useState(false);

    const [confirmOpen, setConfirmOpen] = useState(false);

    const [deleting, setDeleting] = useState(false);

    const [deleteTarget, setDeleteTarget] = useState(null);

    // ================= SERVICE OPTIONS =================
    const serviceOptions = services.map((s) => ({
        value: s.id,
        label: s.name,
    }));

    // ================= TABLE =================
    const columns = useMemo(
        () => [
            {
                key: "avatarUrl",
                label: "Ảnh",
                render: (row) => (
                    row.avatarUrl ? (
                        <img
                            src={row.avatarUrl}
                            alt="avatar"
                            style={{
                                width: 50,
                                height: 50,
                                objectFit: "cover",
                                borderRadius: 8,
                            }}
                        />
                    ) : "-"
                ),
            },

            {
                key: "name",
                label: "Tên nhân viên",
            },

            {
                key: "specialization",
                label: "Chuyên môn",
                render: (row) =>
                    row.specialization || "-",
            },

            {
                key: "position",
                label: "Chức vụ",
                render: (row) =>
                    row.position || "-",
            },

            {
                key: "experienceYears",
                label: "Kinh nghiệm",
                render: (row) =>
                    row.experienceYears
                        ? `${row.experienceYears} năm`
                        : "-",
            },

            {
                key: "services",
                label: "Dịch vụ",

                render: (row) => {

                    if (
                        !Array.isArray(row.services) ||
                        row.services.length === 0
                    ) {
                        return "-";
                    }

                    return row.services
                        .map((s) => s.name)
                        .join(", ");
                },
            },

            {
                key: "isActive",
                label: "Trạng thái",

                render: (row) =>
                    row.isActive
                        ? "Hoạt động"
                        : "Ngưng hoạt động",
            },
        ],
        []
    );

    // ================= FETCH STAFF =================
    const fetchData = useCallback(async (page = 1) => {

        try {

            const res = await adminService.staffs.getAll({
                page,
                size: 10,
            });

            if (!res?.data?.success) return;

            const list = res.data.data;

            const pagination = res.data.pagination;

            setRows(list || []);

            setPaging({
                page: pagination.page || 1,
                last: pagination.last || 1,
            });

        } catch (err) {

            console.error("fetch staffs error:", err);
        }

    }, []);

    // ================= FETCH SERVICES =================
    const fetchServices = useCallback(async () => {

        try {

            const res = await adminService.services.getAll({
                page: 1,
                size: 999,
            });

            if (!res?.data?.success) return;

            setServices(res.data.data || []);

        } catch (err) {

            console.error("fetch services error:", err);
        }

    }, []);

    useEffect(() => {

        fetchData(1);

        fetchServices();

    }, [fetchData, fetchServices]);

    // ================= PAGINATION =================
    const handlePageChange = (page) => {

        fetchData(page);
    };

    // ================= ACTION =================
    const openCreate = () => {

        setViewMode(false);

        setEditing(null);

        setOpen(true);
    };

    const closeModal = () => {

        setOpen(false);

        setEditing(null);

        setViewMode(false);
    };

    const openEdit = (row) => {

        setViewMode(false);

        setEditing({
            ...row,

            serviceIds:
                row.services?.map((s) => s.id) || [],
        });

        setOpen(true);
    };

    const openView = (row) => {

        setViewMode(true);

        setEditing({
            ...row,

            serviceIds:
                row.services?.map((s) => s.id) || [],
        });

        setOpen(true);
    };

    const askDelete = (row) => {

        setDeleteTarget(row);

        setConfirmOpen(true);
    };

    // ================= DELETE =================
    const handleConfirmDelete = async () => {

        if (!deleteTarget) return;

        try {

            setDeleting(true);

            await adminService.staffs.delete(
                deleteTarget.id
            );

            setConfirmOpen(false);

            setDeleteTarget(null);

            await fetchData(paging.page);

        } catch (err) {

            console.error("delete staff error:", err);

        } finally {

            setDeleting(false);
        }
    };

    // ================= SUBMIT =================
    const handleSubmitForm = async (formData) => {

        if (viewMode) return;

        try {

            setSaving(true);

            if (!editing) {

                await adminService.staffs.create(
                    formData
                );

            } else {

                await adminService.staffs.update(
                    editing.id,
                    formData
                );
            }

            closeModal();

            await fetchData(paging.page);

        } catch (err) {

            console.error("save staff error:", err);

        } finally {

            setSaving(false);
        }
    };

    return (
        <>
            {/* TITLE */}
            <div className="BotConfigTitle">
                <span>Staff Management</span>
            </div>

            <hr />

            {/* ACTION */}
            <ActionCard
                title="Tổng:"
                value={rows.length}
                subtitle="Nhân viên hiện tại"
                onAdd={openCreate}
                showDelete={false}
                addLabel="THÊM NHÂN VIÊN"
            />

            <hr />

            {/* TABLE TITLE */}
            <div
                className="BotConfigTitle"
                style={{ marginTop: "20px" }}
            >
                <span>Bảng dữ liệu</span>
            </div>

            {/* TABLE */}
            <DataTable
                columns={columns}
                rows={rows}
                onView={openView}
                onEdit={openEdit}
                onDelete={askDelete}
            />

            {/* PAGINATION */}
            <div
                style={{
                    marginTop: 16,
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <RenderPagination
                    data={paging}
                    onPageChange={handlePageChange}
                />
            </div>

            {/* MODAL */}
            <Modal
                open={open}
                title={
                    viewMode
                        ? "Chi tiết nhân viên"
                        : editing
                            ? "Sửa nhân viên"
                            : "Thêm nhân viên"
                }
                onClose={closeModal}
                size="md"
            >
                <StaffForm
                    initialValues={editing}
                    onCancel={closeModal}
                    onSubmit={handleSubmitForm}
                    submitText={
                        editing
                            ? "Cập nhật"
                            : "Tạo mới"
                    }
                    loading={saving}
                    readOnly={viewMode}
                    serviceOptions={serviceOptions}
                />
            </Modal>

            {/* CONFIRM DELETE */}
            <ConfirmModal
                open={confirmOpen}
                title="Xoá nhân viên"
                message={`Bạn chắc chắn muốn xoá "${deleteTarget?.name ?? ""}" không?`}
                danger
                loading={deleting}
                onCancel={() => {

                    if (deleting) return;

                    setConfirmOpen(false);

                    setDeleteTarget(null);
                }}
                onConfirm={handleConfirmDelete}
            />
        </>
    );
}
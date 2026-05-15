import { useEffect, useState, useMemo, useCallback } from "react";
import { adminService } from "@/services/Admin/adminService";

import DataTable from "@/components/Admin/DataTable/DataTable";
import ActionCard from "@/components/Admin/ActionCard/ActionCard";
import Modal from "@/components/Admin/Modal/Modal";
import ConfirmModal from "@/components/Admin/Modal/ConfirmModal";

import ScheduleForm from "@/components/Admin/AdminForms/ScheduleForm";
import RenderPagination from "@/components/Commons/RenderPagination/RenderPagination";

export default function ScheduleAdminList() {
    const [rows, setRows] = useState([]);
    const [paging, setPaging] = useState({
        page: 1,
        last: 1,
    });

    // Thêm state để lưu danh sách nhân viên cho Dropdown
    const [staffs, setStaffs] = useState([]);

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [saving, setSaving] = useState(false);
    const [viewMode, setViewMode] = useState(false);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    // ================= STAFF OPTIONS =================
    // Chuyển mảng staffs thành định dạng { value, label } cho thẻ Select
    const staffOptions = useMemo(() => {
        return staffs.map((s) => ({
            value: s.id,
            label: s.name,
        }));
    }, [staffs]);

    // ================= TABLE COLUMNS =================
    const columns = useMemo(
        () => [
            {
                key: "staffName",
                label: "Tên nhân viên",
                // Giả định backend trả về object staff hoặc staffName. Nếu khác, bạn điều chỉnh lại key này nhé.
                render: (row) => row.staffName || row.staff?.name || `ID: ${row.staffId}`,
            },
            {
                key: "workDate",
                label: "Ngày làm việc",
            },
            {
                key: "startTime",
                label: "Giờ bắt đầu",
                // Cắt bỏ phần giây (nếu backend trả về HH:mm:ss)
                render: (row) => row.startTime?.substring(0, 5) || "-",
            },
            {
                key: "endTime",
                label: "Giờ kết thúc",
                render: (row) => row.endTime?.substring(0, 5) || "-",
            },
        ],
        []
    );

    // ================= FETCH SCHEDULES =================
    const fetchData = useCallback(async (page = 1) => {
        try {
            const res = await adminService.schedules.getAll({
                page,
                size: 10,
            });

            if (!res?.data?.success) return;

            const list = res.data.data;
            const pagination = res.data.pagination;

            setRows(list || []);
            setPaging({
                page: pagination.page,
                last: pagination.last,
            });
        } catch (err) {
            console.error("fetch schedules error:", err);
        }
    }, []);

    // ================= FETCH STAFFS =================
    const fetchStaffs = useCallback(async () => {
        try {
            const res = await adminService.staffs.getAll({
                page: 1,
                size: 999, // Lấy tất cả nhân viên để làm tùy chọn dropdown
            });

            if (!res?.data?.success) return;
            setStaffs(res.data.data || []);
        } catch (err) {
            console.error("fetch staffs error:", err);
        }
    }, []);

    useEffect(() => {
        fetchData(1);
        fetchStaffs();
    }, [fetchData, fetchStaffs]);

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
        setEditing(row);
        setOpen(true);
    };

    const openView = (row) => {
        setViewMode(true);
        setEditing(row);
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
            await adminService.schedules.delete(deleteTarget.id);

            setConfirmOpen(false);
            setDeleteTarget(null);

            await fetchData(paging.page);
        } catch (err) {
            console.error("delete schedule error:", err);
        } finally {
            setDeleting(false);
        }
    };

    // ================= SUBMIT =================
    const handleSubmitForm = async (payload) => {
        if (viewMode) return;

        try {
            setSaving(true);

            if (!editing) {
                await adminService.schedules.create(payload);
            } else {
                await adminService.schedules.update(editing.id, payload);
            }

            closeModal();
            await fetchData(paging.page);
        } catch (err) {
            console.error("save schedule error:", err);
            throw new Error(
                err?.response?.data?.message || "Đã xảy ra lỗi"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            {/* TITLE */}
            <div className="BotConfigTitle">
                <span>Schedule Management</span>
            </div>

            <hr />

            {/* ACTION CARD */}
            <ActionCard
                title="Tổng:"
                value={rows.length}
                subtitle="Lịch làm việc hiện tại"
                onAdd={openCreate}
                showDelete={false}
                addLabel="THÊM LỊCH"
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
                        ? "Chi tiết lịch làm việc"
                        : editing
                            ? "Sửa lịch làm việc"
                            : "Thêm lịch làm việc"
                }
                onClose={closeModal}
                size="md"
            >
                <ScheduleForm
                    initialValues={editing}
                    onSubmit={handleSubmitForm}
                    onCancel={closeModal}
                    submitText={editing ? "Cập nhật" : "Tạo mới"}
                    loading={saving}
                    readOnly={viewMode}
                    staffOptions={staffOptions} // Truyền danh sách vào đây!
                />
            </Modal>

            {/* CONFIRM DELETE */}
            <ConfirmModal
                open={confirmOpen}
                title="Xóa lịch làm việc"
                message="Bạn chắc chắn muốn xoá lịch làm việc này không?"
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
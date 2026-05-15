import { useEffect, useState, useMemo, useCallback } from "react";
import { adminService } from "@/services/Admin/adminService";

import DataTable from "@/components/Admin/DataTable/DataTable";
import ActionCard from "@/components/Admin/ActionCard/ActionCard";
import Modal from "@/components/Admin/Modal/Modal";
import ConfirmModal from "@/components/Admin/Modal/ConfirmModal";

import BlockedSlotForm from "@/components/Admin/AdminForms/BlockedSlotForm";
import RenderPagination from "@/components/Commons/RenderPagination/RenderPagination";

export default function BlockedSlotAdminList() {
    const [rows, setRows] = useState([]);
    const [paging, setPaging] = useState({
        page: 1,
        last: 1,
    });

    // Thêm state để lưu danh sách nhân viên cho Dropdown
    const [staffs, setStaffs] = useState([]);

    const [open, setOpen] = useState(false);
    const [viewData, setViewData] = useState(null); // Đổi tên từ editing thành viewData vì không có Edit
    const [saving, setSaving] = useState(false);
    const [viewMode, setViewMode] = useState(false);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    // ================= STAFF OPTIONS =================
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
                render: (row) => row.staffName || row.staff?.name || `ID: ${row.staffId}`,
            },
            {
                key: "workDate",
                label: "Ngày khóa",
            },
            {
                key: "startTime",
                label: "Từ giờ",
                render: (row) => row.startTime?.substring(0, 5) || "-",
            },
            {
                key: "endTime",
                label: "Đến giờ",
                render: (row) => row.endTime?.substring(0, 5) || "-",
            },
        ],
        []
    );

    // ================= FETCH BLOCKED SLOTS =================
    const fetchData = useCallback(async (page = 1) => {
        try {
            const res = await adminService.blockedSlots.getAll({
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
            console.error("fetch blocked slots error:", err);
        }
    }, []);

    // ================= FETCH STAFFS =================
    const fetchStaffs = useCallback(async () => {
        try {
            const res = await adminService.staffs.getAll({
                page: 1,
                size: 999,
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
        setViewData(null);
        setOpen(true);
    };

    const closeModal = () => {
        setOpen(false);
        setViewData(null);
        setViewMode(false);
    };

    const openView = (row) => {
        setViewMode(true);
        setViewData(row);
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
            await adminService.blockedSlots.delete(deleteTarget.id);

            setConfirmOpen(false);
            setDeleteTarget(null);

            await fetchData(paging.page);
        } catch (err) {
            console.error("delete blocked slot error:", err);
        } finally {
            setDeleting(false);
        }
    };

    // ================= SUBMIT (CHỈ CREATE) =================
    const handleSubmitForm = async (payload) => {
        if (viewMode) return;

        try {
            setSaving(true);

            // Chỉ gọi hàm create vì không có API update
            await adminService.blockedSlots.create(payload);

            closeModal();
            await fetchData(paging.page);
        } catch (err) {
            console.error("save blocked slot error:", err);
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
                <span>Blocked Slot Management</span>
            </div>

            <hr />

            {/* ACTION CARD */}
            <ActionCard
                title="Tổng:"
                value={rows.length}
                subtitle="Lịch khóa hiện tại"
                onAdd={openCreate}
                showDelete={false}
                addLabel="THÊM LỊCH KHÓA"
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
                onEdit={null} // <--- KHÔNG CHO PHÉP EDIT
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
                        ? "Chi tiết lịch khóa"
                        : "Thêm lịch khóa mới"
                }
                onClose={closeModal}
                size="md"
            >
                <BlockedSlotForm
                    initialValues={viewData}
                    onSubmit={handleSubmitForm}
                    onCancel={closeModal}
                    submitText="Tạo mới"
                    loading={saving}
                    readOnly={viewMode}
                    staffOptions={staffOptions}
                />
            </Modal>

            {/* CONFIRM DELETE */}
            <ConfirmModal
                open={confirmOpen}
                title="Xóa lịch khóa"
                message="Bạn chắc chắn muốn mở khóa (xóa) lịch này không?"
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
import { useEffect, useState, useMemo, useCallback } from "react";
import { adminService } from "@/services/Admin/adminService";
import DataTable from "@/components/Admin/DataTable/DataTable";
import ActionCard from "@/components/Admin/ActionCard/ActionCard";
import Modal from "@/components/Admin/Modal/Modal";
import ConfirmModal from "@/components/Admin/Modal/ConfirmModal";
import BookingServiceForm from "@/components/Admin/AdminForms/BookingServiceForm";
import RenderPagination from "@/components/Commons/RenderPagination/RenderPagination";

export default function BookingServiceAdminList() {

    const [rows, setRows] = useState([]);
    const [paging, setPaging] = useState({
        page: 1,
        last: 1,
    });

    const [categories, setCategories] = useState([]);

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [saving, setSaving] = useState(false);
    const [viewMode, setViewMode] = useState(false);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    // ================= CATEGORY OPTIONS =================
    const categoryOptions = categories.map((c) => ({
        value: c.id,
        label: c.name,
    }));

    const categoryMap = useMemo(() => {

        const map = {};

        categories.forEach((c) => {
            map[c.id] = c.name;
        });

        return map;

    }, [categories]);

    // ================= TABLE =================
    const columns = useMemo(
        () => [
            {
                key: "imageUrl",
                label: "Ảnh",
                render: (row) => (
                    row.imageUrl ? (
                        <img
                            src={row.imageUrl}
                            alt="image"
                            style={{
                                width: 80,          // Rộng hơn để thấy rõ dịch vụ
                                height: 50,         // Giữ nguyên chiều cao để không làm phình chiều cao hàng của bảng
                                objectFit: "cover", // Vẫn giữ cover để không méo ảnh
                                borderRadius: 6,    // Bo góc nhẹ nhàng
                                border: "1px solid #eee", // Viền mỏng để tách biệt nếu ảnh có nền trắng
                            }}
                        />
                    ) : "-"
                ),
            },
            {
                key: "name",
                label: "Tên dịch vụ",
            },
            {
                key: "categoryId",
                label: "Danh mục",
                render: (row) => categoryMap[row.categoryId] || "-",
            },
            {
                key: "duration",
                label: "Thời lượng",
                render: (row) =>
                    row.duration ? `${row.duration} phút` : "-",
            },
            {
                key: "price",
                label: "Giá",
                render: (row) =>
                    row.price
                        ? Number(row.price).toLocaleString("vi-VN") + " đ"
                        : "-",
            },
            {
                key: "isActive",
                label: "Trạng thái",
                render: (row) =>
                    row.isActive ? "✔️ Hoạt động" : "❌ Ngừng",
            },
        ],
        [categoryMap]
    );

    // ================= FETCH =================
    const fetchData = useCallback(async (page = 1) => {

        try {

            const res = await adminService.services.getAll({
                page,
                size: 5,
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
            console.error("fetch booking services error:", err);
        }

    }, []);

    // ================= FETCH CATEGORY =================
    const fetchCategories = useCallback(async () => {

        try {

            const res = await adminService.categories.getAll();

            if (!res?.data?.success) return;

            setCategories(res.data.data || []);

        } catch (err) {
            console.error("fetch categories error:", err);
        }

    }, []);

    useEffect(() => {
        fetchData(1);
        fetchCategories();
    }, [fetchData, fetchCategories]);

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

            await adminService.services.delete(deleteTarget.id);

            setConfirmOpen(false);
            setDeleteTarget(null);

            await fetchData(paging.page);

        } catch (err) {
            console.error("delete booking service error:", err);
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
                await adminService.services.create(formData);
            } else {
                await adminService.services.update(
                    editing.id,
                    formData
                );
            }

            closeModal();

            await fetchData(paging.page);

        } catch (err) {
            console.error("save booking service error:", err);
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <div className="BotConfigTitle">
                <span>Booking Service Management</span>
            </div>

            <hr />

            {/* ACTION */}
            <ActionCard
                title="Tổng:"
                value={rows.length}
                subtitle="Dịch vụ hiện tại"
                onAdd={openCreate}
                showDelete={false}
                addLabel="THÊM DỊCH VỤ"
            />

            <hr />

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
                        ? "Chi tiết dịch vụ"
                        : editing
                            ? "Sửa dịch vụ"
                            : "Thêm dịch vụ"
                }
                onClose={closeModal}
                size="md"
            >
                <BookingServiceForm
                    initialValues={editing}
                    onCancel={closeModal}
                    onSubmit={handleSubmitForm}
                    submitText={editing ? "Cập nhật" : "Tạo mới"}
                    loading={saving}
                    readOnly={viewMode}
                    categoryOptions={categoryOptions}
                />
            </Modal>

            {/* CONFIRM DELETE */}
            <ConfirmModal
                open={confirmOpen}
                title="Xoá dịch vụ"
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
import { useEffect, useState } from "react";
import Input from "@/components/Admin/FormControls/Input";
import Textarea from "@/components/Admin/FormControls/Textarea";
import Select from "@/components/Admin/FormControls/Select";
import Upload from "@/components/Admin/FormControls/Upload";
import "@/components/Admin/FormControls/FormControls.scss";

const emptyForm = {
    name: "",
    description: "",
    duration: "",
    price: "",
    categoryId: "",
    isActive: true,
    imageFile: null,
};

export default function BookingServiceForm({
    initialValues,
    onSubmit,
    onCancel,
    submitText = "Lưu",
    loading = false,
    readOnly = false,
    categoryOptions = [],
}) {

    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    useEffect(() => {

        setForm({
            ...emptyForm,
            ...initialValues,
            imageFile: null,
        });

        setErrors({});

    }, [initialValues]);

    const setField = (key, value) => {

        if (readOnly) return;

        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [key]: undefined,
        }));
    };

    const validate = () => {

        if (readOnly) return true;

        const e = {};

        if (!form.name?.trim()) {
            e.name = "Vui lòng nhập tên dịch vụ";
        }

        if (!form.description?.trim()) {
            e.description = "Vui lòng nhập mô tả";
        }

        if (!form.duration) {
            e.duration = "Vui lòng nhập thời lượng";
        }

        if (!form.price) {
            e.price = "Vui lòng nhập giá";
        }

        if (!form.categoryId) {
            e.categoryId = "Vui lòng chọn danh mục";
        }

        setErrors(e);

        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (readOnly) return;

        if (!validate()) return;

        const formData = new FormData();

        formData.append("name", form.name.trim());

        formData.append("description", form.description.trim());

        formData.append("duration", form.duration);

        formData.append("price", form.price);

        formData.append("categoryId", form.categoryId);

        if (form.isActive !== undefined) {
            formData.append("isActive", form.isActive);
        }

        if (form.imageFile) {
            formData.append("imageFile", form.imageFile);
        }

        await onSubmit?.(formData);
    };

    return (
        <form onSubmit={handleSubmit}>

            {/* NAME */}
            <Input
                label="Tên dịch vụ"
                required
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                error={errors.name}
                placeholder="Nhập tên dịch vụ"
                disabled={loading || readOnly}
            />

            {/* DESCRIPTION */}
            <Textarea
                label="Mô tả"
                required
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                error={errors.description}
                placeholder="Nhập mô tả dịch vụ"
                rows={4}
                disabled={loading || readOnly}
            />

            {/* DURATION */}
            <Input
                label="Thời lượng (phút)"
                required
                type="number"
                value={form.duration}
                onChange={(e) => setField("duration", e.target.value)}
                error={errors.duration}
                placeholder="VD: 60"
                disabled={loading || readOnly}
            />

            {/* PRICE */}
            <Input
                label="Giá"
                required
                type="number"
                value={form.price}
                onChange={(e) => setField("price", e.target.value)}
                error={errors.price}
                placeholder="VD: 500000"
                disabled={loading || readOnly}
            />

            {/* CATEGORY */}
            <Select
                label="Danh mục"
                required
                value={form.categoryId}
                onChange={(e) => setField("categoryId", e.target.value)}
                error={errors.categoryId}
                options={categoryOptions}
                disabled={loading || readOnly}
            />

            {/* ACTIVE */}
            <Select
                label="Trạng thái hoạt động"
                value={String(form.isActive)}
                onChange={(e) =>
                    setField("isActive", e.target.value === "true")
                }
                options={[
                    {
                        value: "true",
                        label: "Hoạt động",
                    },
                    {
                        value: "false",
                        label: "Ngừng hoạt động",
                    },
                ]}
                disabled={loading || readOnly}
            />

            {/* IMAGE */}
            <Upload
                label="Hình ảnh"
                value={form.imageFile}
                onChange={(file) => setField("imageFile", file)}
            />

            {/* PREVIEW IMAGE */}
            {initialValues?.imageUrl && !form.imageFile && (
                <div style={{ marginTop: 10 }}>
                    <img
                        src={initialValues.imageUrl}
                        alt="preview"
                        style={{
                            width: 120,
                            height: 80,
                            objectFit: "cover",
                        }}
                    />
                </div>
            )}

            {/* ACTION */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 10,
                    marginTop: 12,
                }}
            >
                <button
                    type="button"
                    className="Btn Btn--ghost"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Huỷ
                </button>

                <button
                    type="submit"
                    className="Btn Btn--primary"
                    disabled={loading || readOnly}
                >
                    {loading ? "Đang lưu..." : submitText}
                </button>
            </div>
        </form>
    );
}
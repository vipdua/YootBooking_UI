import { useEffect, useState } from "react";

import Input from "@/components/Admin/FormControls/Input";
import Textarea from "@/components/Admin/FormControls/Textarea";
import Select from "@/components/Admin/FormControls/Select";
import Upload from "@/components/Admin/FormControls/Upload";

import "@/components/Admin/FormControls/FormControls.scss";

const emptyForm = {
    name: "",
    specialization: "",
    description: "",
    position: "",
    experienceYears: "",
    serviceIds: [],
    avatar: null,
};

export default function StaffForm({
    initialValues,
    onSubmit,
    onCancel,
    submitText = "Lưu",
    loading = false,
    readOnly = false,
    serviceOptions = [],
}) {

    const [form, setForm] = useState(emptyForm);

    const [errors, setErrors] = useState({});

    useEffect(() => {

        setForm({
            ...emptyForm,
            ...initialValues,
            avatar: null,
        });

        setErrors({});

    }, [initialValues]);

    // ================= SET FIELD =================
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

    // ================= VALIDATE =================
    const validate = () => {

        if (readOnly) return true;

        const e = {};

        if (!form.name?.trim()) {
            e.name = "Vui lòng nhập tên nhân viên";
        }

        setErrors(e);

        return Object.keys(e).length === 0;
    };

    // ================= SUBMIT =================
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (readOnly) return;

        if (!validate()) return;

        const formData = new FormData();

        // ================= NAME =================
        formData.append(
            "name",
            form.name.trim()
        );

        // ================= SPECIALIZATION =================
        if (form.specialization) {

            formData.append(
                "specialization",
                form.specialization.trim()
            );
        }

        // ================= DESCRIPTION =================
        if (form.description) {

            formData.append(
                "description",
                form.description.trim()
            );
        }

        // ================= POSITION =================
        if (form.position) {

            formData.append(
                "position",
                form.position.trim()
            );
        }

        // ================= EXPERIENCE =================
        if (
            form.experienceYears !== "" &&
            form.experienceYears !== undefined
        ) {

            formData.append(
                "experienceYears",
                form.experienceYears
            );
        }

        // ================= SERVICES =================
        if (
            Array.isArray(form.serviceIds) &&
            form.serviceIds.length > 0
        ) {

            form.serviceIds.forEach((id) => {
                formData.append("serviceIds", id);
            });
        }

        // ================= AVATAR =================
        if (form.avatar) {

            formData.append(
                "avatar",
                form.avatar
            );
        }

        await onSubmit?.(formData);
    };

    return (
        <form onSubmit={handleSubmit}>

            {/* NAME */}
            <Input
                label="Tên nhân viên"
                required
                value={form.name}
                onChange={(e) =>
                    setField("name", e.target.value)
                }
                error={errors.name}
                placeholder="Nhập tên nhân viên"
                disabled={loading || readOnly}
            />

            {/* SPECIALIZATION */}
            <Input
                label="Chuyên môn"
                value={form.specialization}
                onChange={(e) =>
                    setField(
                        "specialization",
                        e.target.value
                    )
                }
                placeholder="VD: Hair Stylist"
                disabled={loading || readOnly}
            />

            {/* POSITION */}
            <Input
                label="Chức vụ"
                value={form.position}
                onChange={(e) =>
                    setField(
                        "position",
                        e.target.value
                    )
                }
                placeholder="VD: Senior Barber"
                disabled={loading || readOnly}
            />

            {/* EXPERIENCE */}
            <Input
                label="Số năm kinh nghiệm"
                type="number"
                value={form.experienceYears}
                onChange={(e) =>
                    setField(
                        "experienceYears",
                        e.target.value
                    )
                }
                placeholder="VD: 3"
                disabled={loading || readOnly}
            />

            {/* DESCRIPTION */}
            <Textarea
                label="Mô tả"
                value={form.description}
                onChange={(e) =>
                    setField(
                        "description",
                        e.target.value
                    )
                }
                placeholder="Nhập mô tả"
                rows={4}
                disabled={loading || readOnly}
            />

            {/* SERVICE */}
            <div className="FC Field" style={{ marginBottom: 16 }}>
                <label className="Field__label">Dịch vụ đảm nhiệm</label>

                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    marginTop: "8px",
                    padding: "10px",
                    border: "1px solid #d9d9d9",
                    borderRadius: "6px",
                    maxHeight: "200px",
                    overflowY: "auto"
                }}>
                    {serviceOptions.map((opt) => {
                        // Kiểm tra xem dịch vụ này đã được chọn chưa
                        const isChecked = form.serviceIds.includes(opt.value);

                        return (
                            <label
                                key={opt.value}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    cursor: readOnly ? "not-allowed" : "pointer"
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={isChecked}
                                    disabled={loading || readOnly}
                                    onChange={(e) => {
                                        const checked = e.target.checked;

                                        // Nếu tích chọn -> thêm id vào mảng. Nếu bỏ chọn -> lọc id đó ra khỏi mảng
                                        const newServiceIds = checked
                                            ? [...form.serviceIds, opt.value]
                                            : form.serviceIds.filter((id) => id !== opt.value);

                                        setField("serviceIds", newServiceIds);
                                    }}
                                    style={{ cursor: "inherit" }}
                                />
                                <span>{opt.label}</span>
                            </label>
                        );
                    })}

                    {serviceOptions.length === 0 && (
                        <span style={{ color: "#999", fontSize: 14 }}>
                            Chưa có dữ liệu dịch vụ.
                        </span>
                    )}
                </div>
            </div>

            {/* AVATAR */}
            <Upload
                label="Ảnh đại diện"
                value={form.avatar}
                onChange={(file) =>
                    setField("avatar", file)
                }
            />

            {/* PREVIEW */}
            {initialValues?.avatarUrl &&
                !form.avatar && (
                    <div style={{ marginTop: 10 }}>
                        <img
                            src={initialValues.avatarUrl}
                            alt="preview"
                            style={{
                                width: 120,
                                height: 120,
                                objectFit: "cover",
                                borderRadius: 8,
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
                    {loading
                        ? "Đang lưu..."
                        : submitText}
                </button>
            </div>
        </form>
    );
}
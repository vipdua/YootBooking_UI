import { useEffect, useState } from "react";
import Input from "@/components/Admin/FormControls/Input";
import "@/components/Admin/FormControls/FormControls.scss";

const emptyForm = {
    email: "",
    role: "USER", // Mặc định gán là USER
    isBanned: false,
};

export default function UserForm({
    initialValues,
    onSubmit,
    onBan,
    onUnban,
    onCancel,
    submitText = "Lưu",
    loading = false,
    readOnly = false,
}) {
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        setForm({
            ...emptyForm,
            ...initialValues,
            // Đổi từ mảng sang 1 chuỗi duy nhất, mặc định là USER nếu rỗng
            role: initialValues?.role?.toUpperCase() || "USER",
            isBanned: initialValues ? !initialValues.isActive : false
        });
        setErrors({});
    }, [initialValues]);

    const setField = (key, value) => {
        if (readOnly) return;
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const validate = () => {
        if (readOnly) return true;
        const e = {};

        if (!form.role) {
            e.role = "Vui lòng chọn quyền cho tài khoản";
        }

        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (readOnly) return;
        if (!validate()) return;

        // Trả về đúng 1 trường 'role' duy nhất, có thể .toLowerCase() hoặc giữ nguyên 
        // tùy thuộc vào Enum của Java Backend (thường Enum Java viết HOA, tôi để nguyên nhé)
        await onSubmit?.({
            role: form.role
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* EMAIL */}
            <Input
                label="Email"
                value={form.email || ""}
                disabled
            />

            {/* ROLE (RADIO BUTTONS) */}
            <div style={{ marginTop: 12 }}>
                <label>Quyền</label>
                <div style={{ display: "flex", gap: 15, marginTop: 6 }}>
                    {["USER", "STAFF", "ADMIN"].map((roleOption) => (
                        <label
                            key={roleOption}
                            style={{
                                cursor: readOnly ? "not-allowed" : "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: 4
                            }}
                        >
                            <input
                                type="radio"
                                name="userRole" // Cùng name thì trình duyệt tự hiểu chỉ được chọn 1
                                value={roleOption}
                                checked={form.role === roleOption}
                                onChange={(e) => setField("role", e.target.value)}
                                disabled={loading || readOnly}
                            />
                            {roleOption}
                        </label>
                    ))}
                </div>

                {errors.role && (
                    <div style={{ color: "red", fontSize: 12, marginTop: 4 }}>
                        {errors.role}
                    </div>
                )}
            </div>

            {/* STATUS */}
            <div style={{ marginTop: 16 }}>
                <label>Trạng thái</label>
                <div style={{ marginTop: 6 }}>
                    {form.isBanned ? (
                        <span style={{ color: "red", fontWeight: 500 }}>Đã bị khóa</span>
                    ) : (
                        <span style={{ color: "green", fontWeight: 500 }}>Hoạt động</span>
                    )}
                </div>
            </div>

            {/* ACTION BUTTONS */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 10,
                    marginTop: 20,
                }}
            >
                {/* BAN / UNBAN */}
                {form.isBanned ? (
                    <button
                        type="button"
                        className="Btn Btn--primary"
                        onClick={() => onUnban?.(initialValues.id)}
                        disabled={loading}
                    >
                        Mở khóa
                    </button>
                ) : (
                    <button
                        type="button"
                        className="Btn Btn--danger"
                        onClick={() => onBan?.(initialValues.id)}
                        disabled={loading}
                    >
                        Khóa tài khoản
                    </button>
                )}

                <div style={{ display: "flex", gap: 10 }}>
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
            </div>
        </form>
    );
}
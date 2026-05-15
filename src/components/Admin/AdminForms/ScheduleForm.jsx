import { useEffect, useState } from "react";
import Input from "@/components/Admin/FormControls/Input";
import Select from "@/components/Admin/FormControls/Select"; // Chắc chắn bạn có component này
import "@/components/Admin/FormControls/FormControls.scss";

const emptyForm = {
    staffId: "",
    workDate: "",
    startTime: "",
    endTime: "",
};

export default function ScheduleForm({
    initialValues,
    onSubmit,
    onCancel,
    submitText = "Lưu",
    loading = false,
    readOnly = false,
    staffOptions = [], // Cần truyền danh sách nhân viên vào đây để làm dropdown
}) {
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        // Xử lý format ngày/giờ từ initialValues nếu có (để hiển thị lúc Edit)
        setForm({
            ...emptyForm,
            ...initialValues,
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

        if (!form.staffId) {
            e.staffId = "Vui lòng chọn nhân viên";
        }

        if (!form.workDate) {
            e.workDate = "Vui lòng chọn ngày làm việc";
        }

        if (!form.startTime) {
            e.startTime = "Vui lòng chọn giờ bắt đầu";
        }

        if (!form.endTime) {
            e.endTime = "Vui lòng chọn giờ kết thúc";
        }

        // Logic phụ: Giờ kết thúc phải sau giờ bắt đầu
        if (form.startTime && form.endTime && form.startTime >= form.endTime) {
            e.endTime = "Giờ kết thúc phải lớn hơn giờ bắt đầu";
        }

        setErrors(e);

        return Object.keys(e).length === 0;
    };

    // ================= SUBMIT =================
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (readOnly) return;
        if (!validate()) return;

        try {
            // Đóng gói thành Object chuẩn JSON gửi về Backend
            const payload = {
                staffId: Number(form.staffId),
                workDate: form.workDate,   // Trả về dạng YYYY-MM-DD
                startTime: form.startTime, // Trả về dạng HH:mm
                endTime: form.endTime,     // Trả về dạng HH:mm
            };

            await onSubmit?.(payload);
        } catch (err) {
            console.error("Submit schedule error:", err);
            // Có thể set error chung ở đây nếu cần
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* STAFF (Nhân viên) */}
            <Select
                label="Nhân viên"
                required
                value={form.staffId}
                onChange={(e) => setField("staffId", e.target.value)}
                error={errors.staffId}
                options={staffOptions}
                placeholder="-- Chọn nhân viên --"
                disabled={loading || readOnly}
            />

            {/* WORK DATE (Ngày làm việc) */}
            <Input
                label="Ngày làm việc"
                required
                type="date"
                value={form.workDate}
                onChange={(e) => setField("workDate", e.target.value)}
                error={errors.workDate}
                disabled={loading || readOnly}
            />

            <div style={{ display: "flex", gap: "16px" }}>
                {/* START TIME */}
                <div style={{ flex: 1 }}>
                    <Input
                        label="Giờ bắt đầu"
                        required
                        type="time"
                        value={form.startTime}
                        onChange={(e) => setField("startTime", e.target.value)}
                        error={errors.startTime}
                        disabled={loading || readOnly}
                    />
                </div>

                {/* END TIME */}
                <div style={{ flex: 1 }}>
                    <Input
                        label="Giờ kết thúc"
                        required
                        type="time"
                        value={form.endTime}
                        onChange={(e) => setField("endTime", e.target.value)}
                        error={errors.endTime}
                        disabled={loading || readOnly}
                    />
                </div>
            </div>

            {/* ACTION BUTTONS */}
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
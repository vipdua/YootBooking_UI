import { useEffect, useState } from "react";
import { useLocation, useNavigate, } from "react-router-dom";
import dayjs from "dayjs";
import AppointmentSummary from "@/components/Appointment/AppointmentSummary";
import AppointmentForm from "@/components/Appointment/AppointmentForm";
import StaffSelector from "@/components/Appointment/StaffSelector";
import TimeSlotPicker from "@/components/Appointment/TimeSlotPicker";
import PaymentSection from "@/components/Appointment/PaymentSection";
import { staffService } from "@/services/staffService";
import { appointmentService } from "@/services/appointmentService";
import { userService } from "@/services/userService";
import { isAuthenticated } from "@/utils/tokenService";

function AppointmentPage() {

    // ================= ROUTER =================
    const { state } = useLocation();

    const navigate = useNavigate();

    // ================= SERVICE =================
    const service = state?.service;

    // ================= STATES =================
    const [staffs, setStaffs] = useState([]);
    const [selectedStaff, setSelectedStaff] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [loadingPayment, setLoadingPayment] = useState(false);
    const [loadingStaffs, setLoadingStaffs] = useState(false);
    const [appointmentId, setAppointmentId] = useState(null);

    // ================= FORM =================
    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        email: "",
        note: "",
    });

    // ================= SLOT =================
    const [slots] = useState([
        "09:00",
        "09:30",
        "10:00",
        "10:30",
        "11:00",
        "13:00",
        "13:30",
        "14:00",
        "15:00",
        "16:00",
        "17:00",
    ]);

    // ================= CHECK SERVICE =================
    useEffect(() => {

        if (!service) {

            navigate("/services");
        }

    }, [service, navigate]);

    // ================= FETCH STAFF =================
    useEffect(() => {

        const fetchStaffs = async () => {

            try {

                setLoadingStaffs(true);

                const res =
                    await staffService.getStaffs({
                        serviceId: service.id,
                        page: 1,
                        size: 20,
                    });

                setStaffs(
                    res.data.data || []
                );

            } catch (error) {

                console.error(
                    "Lỗi lấy staff:",
                    error
                );

            } finally {

                setLoadingStaffs(false);
            }
        };

        if (service?.id) {

            fetchStaffs();
        }

    }, [service]);

    // ================= FETCH PROFILE =================
    useEffect(() => {

        const fetchProfile = async () => {

            try {

                // chưa login
                if (!isAuthenticated()) {
                    return;
                }

                const res =
                    await userService.getMyProfile();

                const user =
                    res.data.data;

                setForm((prev) => ({
                    ...prev,

                    fullName:
                        user.fullName || "",

                    phone:
                        user.phone || "",

                    email:
                        user.email || "",
                }));

            } catch (error) {

                console.error(
                    "Lỗi lấy profile:",
                    error
                );
            }
        };

        fetchProfile();

    }, []);

    // ================= FORM CHANGE =================
    const handleFormChange = (data) => {

        setForm(data);
    };

    // ================= VALIDATE =================
    const validateAppointment = () => {

        if (!form.fullName) {

            alert(
                "Vui lòng nhập họ tên"
            );

            return false;
        }

        if (!form.phone) {

            alert(
                "Vui lòng nhập số điện thoại"
            );

            return false;
        }

        if (!selectedStaff) {

            alert(
                "Vui lòng chọn nhân viên"
            );

            return false;
        }

        if (!selectedDate) {

            alert(
                "Vui lòng chọn ngày"
            );

            return false;
        }

        if (!selectedSlot) {

            alert(
                "Vui lòng chọn giờ"
            );

            return false;
        }

        return true;
    };

    // ================= BUILD TIME =================
    const buildDateTime = () => {

        const startTime =
            `${selectedDate}T${selectedSlot}:00`;

        const endTime =
            dayjs(startTime)
                .add(
                    service.duration,
                    "minute"
                )
                .format(
                    "YYYY-MM-DDTHH:mm:ss"
                );

        return {
            startTime,
            endTime,
        };
    };

    // ================= CREATE APPOINTMENT =================
    const handleCreateAppointment = async () => {

        try {

            const valid =
                validateAppointment();

            if (!valid) {

                return;
            }

            // ================= RETURN OLD =================
            if (appointmentId) {

                alert(
                    "Lịch hẹn đã được tạo trước đó"
                );

                return appointmentId;
            }

            const {
                startTime,
                endTime,
            } = buildDateTime();

            // ================= CREATE =================
            const appointmentRes =
                await appointmentService
                    .createAppointment({

                        staffId:
                            selectedStaff.id,

                        serviceId:
                            service.id,

                        customerName:
                            form.fullName,

                        customerPhone:
                            form.phone,

                        customerEmail:
                            form.email,

                        note:
                            form.note,

                        startTime,

                        endTime,
                    });

            const createdId =
                appointmentRes.data.data.id;

            setAppointmentId(createdId);

            alert(
                "Đặt lịch thành công"
            );

            return createdId;

        } catch (error) {

            console.error(
                "Lỗi tạo lịch:",
                error
            );

            alert(
                error?.response?.data?.message ||
                "Đặt lịch thất bại"
            );
        }
    };

    // ================= PAYMENT =================
    const handlePayment = async () => {

        try {

            setLoadingPayment(true);

            let id = appointmentId;

            // ================= CREATE FIRST =================
            if (!id) {

                id =
                    await handleCreateAppointment();
            }

            if (!id) {

                return;
            }

            // ================= CREATE PAYMENT =================
            const paymentRes =
                await appointmentService
                    .createPayment(id);

            const paymentUrl =
                paymentRes.data.data.paymentUrl;

            // ================= REDIRECT =================
            window.location.href =
                paymentUrl;

        } catch (error) {

            console.error(
                "Lỗi thanh toán:",
                error
            );

            alert(
                error?.response?.data?.message ||
                "Thanh toán thất bại"
            );

        } finally {

            setLoadingPayment(false);
        }
    };

    // ================= EMPTY =================
    if (!service) {

        return null;
    }

    return (

        <main className="appointment-page">

            {/* SUMMARY */}
            <AppointmentSummary
                service={service}
            />

            {/* STAFF */}
            <StaffSelector
                staffs={staffs}
                selectedStaff={selectedStaff}
                onSelect={setSelectedStaff}
                loading={loadingStaffs}
            />

            {/* SLOT */}
            <TimeSlotPicker
                slots={slots}
                selectedDate={selectedDate}
                selectedSlot={selectedSlot}
                onDateChange={setSelectedDate}
                onSelect={setSelectedSlot}
            />

            {/* FORM */}
            <AppointmentForm
                service={service}
                form={form}
                onChange={handleFormChange}
                onSubmit={handleCreateAppointment}
            />

            {/* PAYMENT */}
            <PaymentSection
                service={service}
                loading={loadingPayment}
                onPayment={handlePayment}
            />

        </main>
    );
}

export default AppointmentPage;
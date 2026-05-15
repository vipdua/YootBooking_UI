import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ChangePassword from "@/pages/ChangePassword";
import ForgotPassword from "@/pages/ForgotPassword";
import OTPVerifyPassword from "@/pages/OTPVerifyPassword";
import MainLayout from "@/components/MainLayout/MainLayout";
import OTPVerifyForgotPassword from "../pages/OTPVerifyForgotPassword";
import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../components/Admin/AdminLayout/AdminLayout";
import ListMenuHome from "@/pages/Admin/Menu-Home";
import ListMenuHeaderFooter from "@/pages/Admin/Menu-Header-Footer";
import ListCategory from "@/pages/Admin/Category";
import PaymentResultPage from "@/pages/PaymentResultPage";
import ProfilePage from "@/pages/ProfilePage";
import ListUsers from "@/pages/Admin/User";
import ServiceListPage from "@/pages/ServiceListPage";
import ServiceDetailPage from "@/pages/ServiceDetailPage";
import AppointmentPage from "@/pages/AppointmentPage";
import AppointmentManagementPage from "@/pages/AppointmentManagementPage";
import MyAppointmentPage from "@/pages/MyAppointmentPage";
import ListStaff from "@/pages/Admin/Staffs";
import ListBookingService from "@/pages/Admin/BookingService";
import ListSchedule from "@/pages/Admin/Schedule";
import ListBlockedSlots from "@/pages/Admin/BlockedSlot";
import ChatPage from "@/pages/ChatPage";

export default function AppRoutes() {
    return (
        <Routes>

            {/* ===== PUBLIC ===== */}
            <Route element={<MainLayout />}>
                <Route path="/home" element={<Home />} />
                <Route path="/services" element={<ServiceListPage />} />
                <Route path="/services/:id" element={<ServiceDetailPage />} />
                <Route path="/appointment" element={<AppointmentPage />} />
                <Route path="/chat" element={<ChatPage />} />
            </Route>

            {/* ===== AUTH ===== */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/changepassword" element={<ChangePassword />} />
            <Route path="/forgotpassword" element={<ForgotPassword />} />
            <Route path="/otpverify" element={<OTPVerifyPassword />} />
            <Route path="/otpverifyforgotpassword" element={<OTPVerifyForgotPassword />} />

            {/* ===== USER / ADMIN / STAFF ===== */}
            <Route element={<ProtectedRoute allowedRoles={["USER", "ADMIN", "STAFF"]} />}>
                <Route element={<MainLayout />}>
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/payment-result" element={<PaymentResultPage />} />
                    <Route path="/my-appointments" element={<MyAppointmentPage />} />
                    <Route path="/appointmentmanager" element={<AppointmentManagementPage />} />
                </Route>
            </Route>

            {/* ===== ADMIN ONLY ===== */}
            <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                <Route path="/admin" element={<AdminLayout />}>
                    <Route path="Menu-Home" element={<ListMenuHome />} />
                    <Route path="Menu-Header-Footer" element={<ListMenuHeaderFooter />} />
                    <Route path="danh-muc" element={<ListCategory />} />
                    <Route path="nhan-vien" element={<ListStaff />} />
                    <Route path="dich-vu" element={<ListBookingService />} />
                    <Route path="lich-trinh" element={<ListSchedule />} />
                    <Route path="huy-lich-trinh" element={<ListBlockedSlots />} />
                    <Route path="nguoi-dung" element={<ListUsers />} />
                </Route>
            </Route>

            {/* ===== 403 ===== */}
            <Route path="/403" element={<div>Không có quyền truy cập</div>} />

        </Routes>
    );
}

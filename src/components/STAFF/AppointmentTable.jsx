import AppointmentRow from "./AppointmentRow";

import "./AppointmentTable.scss";

export default function AppointmentTable({ appointments = [], onReload, }) {
    // ================= EMPTY =================
    if (!appointments.length) {

        return (

            <div className="appointment-table__empty">

                Chưa có lịch hẹn nào

            </div>
        );
    }

    return (
        <div className="appointment-table-wrapper">
            <table className="appointment-table">
                <thead>
                    <tr>
                        <th>Khách hàng</th>
                        <th>Dịch vụ</th>
                        <th>Nhân viên</th>
                        <th>Thời gian</th>
                        <th>Thanh toán</th>
                        <th>Trạng thái</th>
                        <th>Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {appointments.map(
                        (appointment) => (
                            <AppointmentRow
                                key={appointment.id}
                                appointment={appointment}
                                onReload={onReload}
                            />
                        )
                    )}

                </tbody>
            </table>
        </div>
    );
}
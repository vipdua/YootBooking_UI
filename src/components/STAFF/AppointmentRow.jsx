import dayjs from "dayjs";

import AppointmentActions from "./AppointmentActions";

import "./AppointmentRow.scss";

export default function AppointmentRow({ appointment, onReload, }) {
    return (

        <tr className="appointment-row">

            {/* CUSTOMER */}
            <td className="appointment-row__customer">
                {appointment.userName ||
                    appointment.userEmail ||
                    "N/A"}
            </td>

            {/* SERVICE */}
            <td className="appointment-row__service">

                {appointment.serviceName || "N/A"}

            </td>

            {/* STAFF */}
            <td className="appointment-row__staff">

                {appointment.staffName || "N/A"}

            </td>

            {/* TIME */}
            <td className="appointment-row__time">

                {appointment.startTime
                    ? dayjs(
                        appointment.startTime
                    ).format(
                        "DD/MM/YYYY HH:mm"
                    )
                    : "N/A"}

            </td>

            {/* PAYMENT STATUS */}
            <td>

                <span
                    className={`
                        appointment-row__payment
                        payment-${appointment.paymentStatus?.toLowerCase()}
                    `}
                >

                    {appointment.paymentStatus}

                </span>

            </td>

            {/* APPOINTMENT STATUS */}
            <td>

                <span
                    className={`
                        appointment-row__status
                        status-${appointment.status?.toLowerCase()}
                    `}
                >

                    {appointment.status}

                </span>

            </td>

            {/* ACTIONS */}
            <td className="appointment-row__actions">

                <AppointmentActions
                    appointment={appointment}
                    onReload={onReload}
                />

            </td>

        </tr>
    );
}
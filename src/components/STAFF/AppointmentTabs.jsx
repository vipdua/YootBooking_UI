import "./AppointmentTabs.scss";

export default function AppointmentTabs({ active, setActive, }) {
    // ================= TABS =================
    const tabs = [
        {
            value: "ALL",
            label: "Tất cả",
        },

        {
            value: "PENDING",
            label: "Chờ xác nhận",
        },

        {
            value: "CONFIRMED",
            label: "Đã xác nhận",
        },

        {
            value: "COMPLETED",
            label: "Hoàn thành",
        },

        {
            value: "CANCELLED",
            label: "Đã hủy",
        },
    ];

    return (
        <div className="appointment-tabs">
            {tabs.map((tab) => (

                <button
                    key={tab.value}
                    className={
                        active === tab.value
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        setActive(tab.value)
                    }
                >
                    {tab.label}
                </button>
            ))}

        </div>
    );
}
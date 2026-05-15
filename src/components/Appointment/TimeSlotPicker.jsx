import "./TimeSlotPicker.scss";

function TimeSlotPicker({
    slots = [],
    selectedSlot,
    selectedDate,
    onDateChange,
    onSelect,
}) {

    // ================= EMPTY =================
    if (!slots.length) {

        return (

            <div className="time-slot-picker__empty">
                Không có khung giờ khả dụng
            </div>
        );
    }

    return (

        <div className="time-slot-picker">

            {/* HEADER */}
            <div className="time-slot-picker__header">

                <h3 className="time-slot-picker__title">
                    Chọn lịch hẹn
                </h3>

                <p className="time-slot-picker__subtitle">
                    Vui lòng chọn ngày và giờ phù hợp
                </p>

            </div>

            {/* DATE */}
            <div className="time-slot-picker__date">

                <label>
                    Ngày đặt lịch
                </label>

                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) =>
                        onDateChange?.(e.target.value)
                    }
                    min={
                        new Date()
                            .toISOString()
                            .split("T")[0]
                    }
                />

            </div>

            {/* LIST */}
            <div className="time-slot-picker__list">

                {slots.map((slot, index) => {

                    const isSelected =
                        selectedSlot === slot;

                    return (

                        <button
                            key={index}
                            type="button"
                            className={`
                                time-slot
                                ${isSelected
                                    ? "active"
                                    : ""}
                            `}
                            onClick={() =>
                                onSelect?.(slot)
                            }
                        >

                            {/* TIME */}
                            <span className="time-slot__time">
                                {slot}
                            </span>

                        </button>
                    );
                })}

            </div>

        </div>
    );
}

export default TimeSlotPicker;
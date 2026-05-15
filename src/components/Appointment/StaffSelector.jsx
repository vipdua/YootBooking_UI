import "./StaffSelector.scss";

function StaffSelector({
    staffs = [],
    selectedStaff,
    onSelect,
}) {

    // ================= EMPTY =================
    if (!staffs.length) {

        return (

            <div className="staff-selector__empty">
                Hiện chưa có nhân viên khả dụng
            </div>
        );
    }

    return (

        <div className="staff-selector">

            {/* HEADER */}
            <div className="staff-selector__header">

                <h2 className="staff-selector__title">
                    Chọn nhân viên
                </h2>

                <p className="staff-selector__subtitle">
                    Lựa chọn chuyên viên phù hợp với bạn
                </p>

            </div>

            {/* LIST */}
            <div className="staff-selector__list">

                {staffs.map((staff) => {

                    const isSelected =
                        selectedStaff?.id === staff.id;

                    return (

                        <button
                            key={staff.id}
                            type="button"
                            className={`
                                staff-card
                                ${isSelected
                                    ? "active"
                                    : ""}
                            `}
                            onClick={() =>
                                onSelect?.(staff)
                            }
                        >

                            {/* AVATAR */}
                            <div className="staff-card__avatar-wrapper">

                                <img
                                    src={
                                        staff.avatarUrl ||
                                        "https://placehold.co/300x300?text=Staff"
                                    }
                                    alt={staff.name}
                                    className="staff-card__avatar"
                                />

                            </div>

                            {/* CONTENT */}
                            <div className="staff-card__content">

                                {/* NAME */}
                                <h3 className="staff-card__name">
                                    {staff.name}
                                </h3>

                                {/* POSITION */}
                                <div className="staff-card__position">
                                    {
                                        staff.position ||
                                        "Hair Stylist"
                                    }
                                </div>

                                {/* SPECIALIZATION */}
                                {staff.specialization && (

                                    <div className="staff-card__specialization">
                                        {staff.specialization}
                                    </div>
                                )}

                                {/* EXPERIENCE */}
                                {staff.experienceYears && (

                                    <div className="staff-card__experience">

                                        {staff.experienceYears}
                                        {" "}
                                        năm kinh nghiệm

                                    </div>
                                )}

                            </div>

                            {/* CHECK */}
                            {isSelected && (

                                <div className="staff-card__check">
                                    ✓
                                </div>
                            )}

                        </button>
                    );
                })}

            </div>

        </div>
    );
}

export default StaffSelector;
import { useState } from "react";

import "./AppointmentForm.scss";

function AppointmentForm({
    service,
    form,
    onChange,
    onSubmit,
}) {

    // ================= CHANGE =================
    const handleChange = (e) => {

        onChange?.({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // ================= SUBMIT =================
    const handleSubmit = async (e) => {

        e.preventDefault();

        onSubmit?.();
    };

    return (

        <div className="appointment-form">

            {/* TITLE */}
            <div className="appointment-form__header">

                <h2 className="appointment-form__title">
                    Thông tin đặt lịch
                </h2>

                <p className="appointment-form__subtitle">
                    Điền đầy đủ thông tin để hoàn tất đặt lịch
                </p>

            </div>

            {/* FORM */}
            <form
                className="appointment-form__form"
                onSubmit={handleSubmit}
            >

                {/* ROW */}
                <div className="appointment-form__row">

                    {/* FULLNAME */}
                    <div className="appointment-form__group">

                        <label>
                            Họ và tên
                        </label>

                        <input
                            type="text"
                            name="fullName"
                            value={form.fullName}
                            onChange={handleChange}
                            placeholder="Nhập họ và tên"
                            required
                        />

                    </div>

                    {/* PHONE */}
                    <div className="appointment-form__group">

                        <label>
                            Số điện thoại
                        </label>

                        <input
                            type="text"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="Nhập số điện thoại"
                            required
                        />

                    </div>

                </div>

                {/* EMAIL */}
                <div className="appointment-form__row">

                    <div className="appointment-form__group">

                        <label>
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Nhập email"
                            disabled
                        />

                    </div>

                </div>

                {/* DURATION */}
                <div className="appointment-form__row">

                    <div className="appointment-form__group">

                        <label>
                            Thời lượng
                        </label>

                        <input
                            type="text"
                            value={`${service?.duration || 0} phút`}
                            disabled
                        />

                    </div>

                </div>

                {/* NOTE */}
                <div className="appointment-form__group">

                    <label>
                        Ghi chú
                    </label>

                    <textarea
                        name="note"
                        value={form.note}
                        onChange={handleChange}
                        placeholder="Nhập yêu cầu thêm..."
                        rows={5}
                    />

                </div>

                {/* BUTTON */}
                <button
                    type="submit"
                    className="appointment-form__submit"
                >
                    Đặt lịch ngay
                </button>

            </form>

        </div>
    );
}

export default AppointmentForm;
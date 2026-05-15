import { useLocation } from "react-router-dom";

import { useEffect, useState } from "react";

import PaymentResultBox from "@/components/Payment/PaymentResultBox";

export default function PaymentResultPage() {

    // ================= LOCATION =================
    const { search } = useLocation();

    // ================= STATE =================
    const [paymentData, setPaymentData] =
        useState(null);

    // ================= PARSE =================
    useEffect(() => {

        const params =
            new URLSearchParams(search);

        const responseCode =
            params.get("vnp_ResponseCode");

        const txnRef =
            params.get("vnp_TxnRef");

        const amount =
            Number(
                params.get("vnp_Amount")
            ) / 100;

        // ================= HAS PARAMS =================
        if (responseCode) {

            const data = {
                responseCode,
                txnRef,
                amount,
            };

            // save cache
            sessionStorage.setItem(
                "payment_result",
                JSON.stringify(data)
            );

            setPaymentData(data);

            return;
        }

        // ================= RESTORE CACHE =================
        const cached =
            sessionStorage.getItem(
                "payment_result"
            );

        if (cached) {

            setPaymentData(
                JSON.parse(cached)
            );
        }

    }, [search]);

    // ================= LOADING =================
    if (!paymentData) {

        return null;
    }

    // ================= SUCCESS =================
    const success =
        paymentData.responseCode === "00";

    // ================= MESSAGE =================
    const message =
        success
            ? "Thanh toán thành công"
            : "Thanh toán thất bại";

    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#f5f6fa",
                padding: "20px",
            }}
        >

            <PaymentResultBox
                success={success}
                message={message}
                orderCode={paymentData.txnRef}
                orderId={paymentData.amount}
            />

        </div>
    );
}
import {
    useRef,
    useState,
} from "react";

import "./MessageInput.scss";

export default function MessageInput({

    onSendMessage,
}) {

    // ================= INPUT =================
    const [message, setMessage] =
        useState("");

    // ================= TEXTAREA REF =================
    const textareaRef =
        useRef(null);

    // ================= AUTO RESIZE =================
    const handleChange = (
        e
    ) => {

        setMessage(
            e.target.value
        );

        // reset height
        e.target.style.height =
            "auto";

        // auto expand
        e.target.style.height =
            `${e.target.scrollHeight}px`;

        // max height
        if (
            e.target.scrollHeight > 140
        ) {

            e.target.style.height =
                "auto";

            e.target.style.overflowY =
                "auto";

        } else {

            e.target.style.overflowY =
                "hidden";
        }
    };

    // ================= SEND =================
    const handleSend = () => {

        const trimmed =
            message.trim();

        if (!trimmed) {
            return;
        }

        onSendMessage?.(
            trimmed
        );

        // clear input
        setMessage("");

        // reset textarea
        if (textareaRef.current) {

            textareaRef.current.style.height =
                "auto";

            textareaRef.current.style.overflowY =
                "hidden";
        }
    };

    // ================= ENTER =================
    const handleKeyDown = (
        e
    ) => {

        if (
            e.key === "Enter" &&
            !e.shiftKey
        ) {

            e.preventDefault();

            handleSend();
        }
    };

    return (

        <div className="message-input">

            {/* INPUT */}
            <textarea

                ref={textareaRef}

                value={message}

                onChange={
                    handleChange
                }

                onKeyDown={
                    handleKeyDown
                }

                placeholder="Nhập tin nhắn..."

                rows={1}
            />

            {/* SEND */}
            <button
                onClick={handleSend}
            >

                Gửi

            </button>

        </div>
    );
}
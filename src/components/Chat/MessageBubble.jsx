import "./MessageBubble.scss";

export default function MessageBubble({

    message,

    isMine,
}) {

    // ================= TIME =================
    const formatTime = (
        date
    ) => {

        if (!date) {
            return "";
        }

        return new Date(date)
            .toLocaleTimeString(
                "vi-VN",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                }
            );
    };

    return (

        <div
            className={`
                message-bubble
                ${isMine
                    ? "mine"
                    : "other"}
            `}
        >

            {/* AVATAR */}
            {!isMine && (

                <img
                    className="
                        message-bubble__avatar
                    "

                    src={
                        message.senderAvatar ||
                        "https://i.pravatar.cc/100"
                    }

                    alt={
                        message.senderName
                    }
                />
            )}

            {/* CONTENT */}
            <div
                className="
                    message-bubble__content
                "
            >

                {/* NAME */}
                {!isMine && (

                    <div
                        className="
                            message-bubble__name
                        "
                    >

                        {
                            message.senderName ||
                            "Unknown"
                        }

                    </div>
                )}

                {/* TEXT */}
                <div
                    className="
                        message-bubble__text
                    "
                >

                    {message.content}

                </div>

                {/* TIME */}
                <div
                    className="
                        message-bubble__time
                    "
                >

                    {
                        formatTime(
                            message.createdAt
                        )
                    }

                </div>

            </div>

        </div>
    );
}